import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "CodeWithShreya",
    short_name: "CodeWithShreya",
    description: "GATE CSE and interview preparation: articles, quizzes, previous year questions and an online compiler.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#070a12",
    theme_color: "#6d35c5",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Question of the day", url: "/gate#daily-question-title" },
      { name: "Topic-wise PYQs", url: "/pyq/practice" },
      { name: "Flashcards", url: "/quizzes" },
      { name: "AI mock interview", url: "/interview-prep/mock-interview" },
    ],
  };
}
