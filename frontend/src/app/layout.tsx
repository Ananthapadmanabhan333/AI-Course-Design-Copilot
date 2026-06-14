import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CourseMind AI | Autonomous Course Design Copilot",
  description: "AI-powered instructional design platform for university courses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen selection:bg-indigo-500/30`}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 border-r border-slate-800 bg-slate-900/50 hidden md:block">
            <div className="p-6">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                CourseMind AI
              </h1>
              <p className="text-xs text-slate-400 mt-1">Design Copilot</p>
            </div>
            <nav className="mt-6 px-4 space-y-1">
              <a href="/" className="block px-4 py-2.5 text-sm rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">Dashboard</a>
              <a href="/builder" className="block px-4 py-2.5 text-sm rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">Course Builder</a>
              <a href="/graph" className="block px-4 py-2.5 text-sm rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">Curriculum Graph</a>
              <a href="/assessments" className="block px-4 py-2.5 text-sm rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">Assessments</a>
              <a href="/analytics" className="block px-4 py-2.5 text-sm rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">Analytics</a>
            </nav>
          </aside>
          
          {/* Main Content */}
          <main className="flex-1 flex flex-col">
            <header className="h-16 border-b border-slate-800 bg-slate-900/20 backdrop-blur flex items-center px-8 justify-between">
              <div className="text-sm text-slate-400">Project: AI 101 Intro to Machine Learning</div>
              <div className="flex items-center gap-4">
                <button className="text-sm bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                  New Course
                </button>
                <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600"></div>
              </div>
            </header>
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
