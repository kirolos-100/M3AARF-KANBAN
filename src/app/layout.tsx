import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeProvider from "@/providers/ThemeProvider";
import QueryProvider from "@/providers/QueryProvider";
import Header from "@/components/Header";
import "./globals.css";
import EmotionCacheProvider from "@/providers/EmotionCache";
import ThemeRegistry from "@/providers/ThemeRegistry";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kanban Board | Frontend Developer Assessment - M3aarf",
  description:
    "A Kanban-style task management dashboard built with Next.js, Material UI, React Query, and Zustand. Developed as part of applying for the Frontend Developer position at M3aarf, featuring drag-and-drop, CRUD operations, search, and infinite scrolling.",
  keywords: [
    "Kanban Board",
    "Task Management",
    "Next.js",
    "React Query",
    "Zustand",
    "Material UI",
    "Drag and Drop",
    "Frontend Developer Assessment",
    "M3aarf",
  ],
  authors: [{ name: "Kirolos Louis" }],
  creator: "Kirolos Louis",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <EmotionCacheProvider>
          <ThemeRegistry>
            <ThemeProvider>
              <QueryProvider>
                <Header />
                {children}
              </QueryProvider>
            </ThemeProvider>
          </ThemeRegistry>
        </EmotionCacheProvider>
      </body>
    </html>
  );
}
