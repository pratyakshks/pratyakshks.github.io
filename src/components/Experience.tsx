import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="max-w-5xl mx-auto px-4 sm:px-8 mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-bold text-xl text-white">Work &amp; Research History</h2>
        <span className="font-mono text-xs text-zinc-500">2024 &mdash; Present</span>
      </div>

      <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
        {experiences.map((exp) => (
          <div key={`${exp.company}-${exp.role}`} className="py-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <div className="font-mono text-xs text-zinc-500">{exp.period}</div>
              <div className="font-semibold text-white mt-1">{exp.company}</div>
              <span className="inline-block mt-2 font-mono text-[11px] text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40">
                {exp.type}
              </span>
            </div>
            <div className="md:col-span-3">
              <h3 className="font-medium text-base text-zinc-200 mb-3">{exp.role}</h3>
              <ul className="space-y-2 text-sm text-zinc-400 mb-4">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-zinc-600 font-mono mt-1">&rarr;</span>
                    <span dangerouslySetInnerHTML={{ __html: b.replace(/\*\*(.*?)\*\*/g, '<strong class="text-zinc-200 font-medium">$1</strong>') }} />
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {exp.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
