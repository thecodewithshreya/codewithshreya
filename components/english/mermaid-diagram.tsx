"use client";

import { Download, ImageDown, LoaderCircle, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

// Renders Mermaid text (built by DiagramGeneratorService) as an SVG in the
// browser. Follows the site theme, zooms, scrolls sideways on small screens,
// and downloads as SVG or PNG.

const zoomSteps = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];

function useSiteDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return dark;
}

function fileName(title: string, extension: string) {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "diagram";
  return `${base}.${extension}`;
}

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Natural size of a rendered Mermaid SVG, from its viewBox.
function svgSize(svg: SVGSVGElement) {
  const box = svg.viewBox?.baseVal;
  return box && box.width ? { width: box.width, height: box.height } : { width: 800, height: 600 };
}

export function MermaidDiagram({ code, title, caption }: { code: string; title: string; caption?: string }) {
  const dark = useSiteDark();
  const reactId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const [zoom, setZoom] = useState<number | null>(null); // null = fit to width
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;
    setError("");
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: dark ? "dark" : "default",
          fontFamily: "ui-sans-serif, system-ui, 'Nirmala UI', 'Noto Sans Devanagari', sans-serif",
          // SVG text labels (not HTML) so the PNG export can draw them.
          htmlLabels: false,
          flowchart: { htmlLabels: false, curve: "basis" },
        });
        const id = `mermaid-${reactId.replace(/[^a-zA-Z0-9]/g, "")}-${dark ? "d" : "l"}`;
        const result = await mermaid.render(id, code);
        if (!cancelled) setSvg(result.svg);
      } catch (cause) {
        console.error("Diagram render failed", cause);
        if (!cancelled) setError("This diagram could not be drawn.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, dark, reactId]);

  // Apply the zoom level to the rendered SVG.
  useEffect(() => {
    const element = containerRef.current?.querySelector("svg");
    if (!element) return;
    const { width, height } = svgSize(element);
    element.removeAttribute("height");
    element.style.height = "auto";
    if (zoom === null) {
      element.style.width = "100%";
      element.style.maxWidth = `${Math.max(width, 320)}px`;
    } else {
      element.style.maxWidth = "none";
      element.style.width = `${Math.round(width * zoom)}px`;
    }
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", title);
    void height;
  }, [svg, zoom, title]);

  function changeZoom(direction: 1 | -1) {
    const element = containerRef.current?.querySelector("svg");
    const current = zoom ?? (element && containerRef.current ? Math.min(1, containerRef.current.clientWidth / svgSize(element).width) : 1);
    const index = zoomSteps.findIndex((step) => step >= current - 0.01);
    const next = zoomSteps[Math.min(zoomSteps.length - 1, Math.max(0, (index === -1 ? zoomSteps.length - 1 : index) + direction))];
    setZoom(next);
  }

  function downloadSvg() {
    downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), fileName(title, "svg"));
  }

  async function downloadPng() {
    const element = containerRef.current?.querySelector("svg");
    if (!element) return;
    setNotice("");
    const { width, height } = svgSize(element);
    const scale = 2;
    const clone = element.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("width", String(width));
    clone.setAttribute("height", String(height));
    clone.style.removeProperty("max-width");
    clone.style.width = `${width}px`;
    const data = new XMLSerializer().serializeToString(clone);
    const image = new Image();
    image.decoding = "async";
    try {
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("load"));
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data)}`;
      });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(width * scale);
      canvas.height = Math.ceil(height * scale);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("canvas");
      context.fillStyle = dark ? "#0b1220" : "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("blob");
      downloadBlob(blob, fileName(title, "png"));
    } catch {
      setNotice("This browser could not make a PNG. Download the SVG instead.");
    }
  }

  const toolButton =
    "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 disabled:opacity-50 dark:text-gray-200 dark:hover:text-blue-200";

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-white dark:bg-[#0b1220]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
        <figcaption className="text-sm font-semibold text-slate-800 dark:text-gray-100">{title}</figcaption>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" className={toolButton} onClick={() => changeZoom(-1)} disabled={!svg} aria-label="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </button>
          <button type="button" className={toolButton} onClick={() => changeZoom(1)} disabled={!svg} aria-label="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button type="button" className={toolButton} onClick={() => setZoom(null)} disabled={!svg} aria-label="Fit to width">
            <Maximize2 className="h-4 w-4" />
          </button>
          <button type="button" className={toolButton} onClick={downloadSvg} disabled={!svg}>
            <Download className="h-4 w-4" /> SVG
          </button>
          <button type="button" className={toolButton} onClick={downloadPng} disabled={!svg}>
            <ImageDown className="h-4 w-4" /> PNG
          </button>
        </div>
      </div>
      <div className="max-h-[70vh] overflow-auto overscroll-contain p-3 [touch-action:pan-x_pan-y_pinch-zoom]">
        {error ? (
          <p className="p-4 text-sm text-rose-700 dark:text-rose-300">{error}</p>
        ) : svg ? (
          <div ref={containerRef} className="mx-auto w-full [&_svg]:mx-auto" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <p className="flex items-center gap-2 p-4 text-sm text-slate-500 dark:text-gray-400">
            <LoaderCircle className="h-4 w-4 animate-spin" /> Drawing diagram…
          </p>
        )}
      </div>
      {(caption || notice) && (
        <p className="border-t border-line px-3 py-2 text-xs text-slate-500 dark:text-gray-400">{notice || caption}</p>
      )}
    </figure>
  );
}
