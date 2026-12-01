import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pratyaksh Kumar Singh | Software Engineer & AI/ML Specialist",
  description: "Portfolio of Pratyaksh Kumar Singh - Software Engineer specializing in Autonomous AI Agents, MCP Servers, GenAI Fine-Tuning, Databricks, and Cloud Data Pipelines.",
  keywords: ["AI Engineer", "GenAI", "Model Context Protocol", "MCP", "FastAPI", "Databricks", "Azure", "PySpark", "Machine Learning"],
  authors: [{ name: "Pratyaksh Kumar Singh" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='25' fill='%230f172a'/><text x='50%' y='55%' font-size='48' font-weight='bold' fill='%2300f2fe' font-family='sans-serif' text-anchor='middle' dominant-baseline='middle'>PS</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('portfolio-theme')==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[#09090b] text-slate-200 antialiased selection:bg-cyan-500 selection:text-black overflow-x-hidden min-h-screen relative`}
      >
        {children}
      </body>
    </html>
  );
}
