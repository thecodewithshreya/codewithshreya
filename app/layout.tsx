import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ServiceWorkerRegister } from "@/components/pwa";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", preload: false });

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("theme");
    const theme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  } catch (_) {
    document.documentElement.classList.add("dark");
  }
`;

export const viewport: Viewport = {
  themeColor: "#6d35c5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://codewithshreya.com"),
  applicationName: "CodeWithShreya",
  appleWebApp: { capable: true, title: "CodeWithShreya", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  title: {
    default: "CodeWithShreya - Learn Computer Science & Programming",
    template: "%s | CodeWithShreya",
  },
  description:
    "Learn Computer Science, Programming, DSA, DBMS, Operating Systems, Computer Networks, AI, and interview preparation with CodeWithShreya.",
  keywords: [
    "CodeWithShreya",
    "Computer Science",
    "Programming",
    "DSA",
    "DBMS",
    "Operating System",
    "Computer Networks",
    "GATE CS",
    "Interview Preparation",
  ],
  openGraph: {
    title: "CodeWithShreya",
    description:
      "Learn Computer Science, Programming, AI, DSA, DBMS, OS, CN and interview preparation.",
    url: "https://codewithshreya.com",
    siteName: "CodeWithShreya",
    type: "website",
    images: [
      {
        url: "/codewithshreya-logo-final.png",
        width: 512,
        height: 512,
        alt: "CodeWithShreya",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Plain inline script: it must run before the first paint, or light-mode visitors see a dark flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ServiceWorkerRegister />
      </body>
      <GoogleAnalytics gaId="G-VQM236MCCS" />
    </html>
  );
}
