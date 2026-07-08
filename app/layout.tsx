import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashu Jaiswal | Full Stack Developer & AI/GenAI Engineer",
  description:
    "Portfolio of Ashu Jaiswal, a full stack developer and AI/GenAI engineer focused on Next.js, Node.js, FastAPI, LLMs, RAG, LangChain, and vector databases.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
