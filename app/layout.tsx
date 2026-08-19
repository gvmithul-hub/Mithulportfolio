import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G. Vignesh Mithul — Data Scientist & AI Engineer",
  description: "Portfolio of G. Vignesh Mithul — Data Science, Machine Learning, LLMs, RAG and AI Agents."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}