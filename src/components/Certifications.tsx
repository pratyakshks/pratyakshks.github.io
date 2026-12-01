import {
  ShieldCheck,
  GraduationCap,
  MapPin,
  Award,
  Database,
  Cloud,
  Trophy,
  Sparkles
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Certifications() {
  const { certifications, personal } = portfolioData;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />;
      case "Database":
        return <Database className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />;
      case "Trophy":
        return <Trophy className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />;
    }
  };

  return (
    <section id="certifications" className="max-w-5xl mx-auto px-4 sm:px-8 mb-16">
      <div className="mb-10">
        <h2 className="font-heading font-bold text-xl text-white mb-6">Accreditations &amp; Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {certifications.map((c) => (
            <div key={c.title} className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-800 flex items-start gap-3 hover:border-zinc-700 transition-colors">
              {getIcon(c.icon)}
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">{c.issuer}</div>
                <div className="text-sm font-medium text-zinc-200 mt-0.5">{c.title}</div>
                <div className="text-xs text-zinc-400 mt-1 line-clamp-2">{c.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Block */}
      <div className="p-6 rounded-xl bg-zinc-900/30 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <GraduationCap className="w-6 h-6 text-cyan-400 shrink-0 mt-1" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold">Education</div>
            <h3 className="font-semibold text-base text-white mt-0.5">{personal.education.institution}</h3>
            <p className="text-xs text-zinc-300 font-medium">{personal.education.degree}</p>
            <p className="text-xs font-mono text-cyan-400 mt-0.5">Specialisation: {personal.education.specialisation}</p>
          </div>
        </div>
        <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-zinc-800">
          <span className="font-mono text-xs text-zinc-400 block">{personal.education.graduation}</span>
          <span className="font-mono text-xs text-zinc-400 flex items-center sm:justify-end gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{personal.education.location}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
