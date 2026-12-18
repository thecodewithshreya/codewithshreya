import { ChevronRight, ExternalLink, Settings } from "lucide-react";

type SettingsLinkProps = {
  // An ms-settings: URI, e.g. "ms-settings:storagesense".
  uri: string;
  // The click path the link skips, e.g. ["Settings", "System", "Storage"].
  path: string[];
};

// A button that opens a Windows Settings page directly. It only does something
// on Windows 10/11, where the browser asks before opening the Settings app, so
// the click path is printed too for readers on other devices.
export function SettingsLink({ uri, path }: SettingsLinkProps) {
  if (!uri.startsWith("ms-settings:")) return null;

  return (
    <a
      href={uri}
      className="not-prose group my-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 rounded-xl border border-violet-500/30 bg-violet-500/[0.07] px-4 py-3 text-sm !text-inherit !no-underline transition hover:border-violet-500/60 hover:bg-violet-500/[0.12]"
    >
      <Settings aria-hidden className="mr-1 h-4 w-4 shrink-0 text-violet-400" />
      {path.map((step, index) => (
        <span key={step + index} className="flex items-center gap-1.5">
          {index > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 text-slate-500" />}
          <span className={index === path.length - 1 ? "font-semibold" : ""}>{step}</span>
        </span>
      ))}
      <span className="ml-auto flex items-center gap-1 pl-3 text-xs font-medium text-violet-400">
        Open on Windows
        <ExternalLink aria-hidden className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
