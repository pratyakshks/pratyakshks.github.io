import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { personal } = portfolioData;

  return (
    <footer className="py-8 border-t border-zinc-800/80 text-xs font-mono text-zinc-500">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; {currentYear} {personal.name} &bull; Software Engineer
        </div>
        <div className="flex items-center gap-4">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
            LinkedIn
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
            GitHub
          </a>
          <a href="#hero" className="hover:text-zinc-300">
            Back to Top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
