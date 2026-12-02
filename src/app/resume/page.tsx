"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Printer,
  Mail,
  Github,
  Linkedin
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import ThemeToggle from "@/components/ThemeToggle";

export default function ResumePage() {
  const { personal } = portfolioData;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-cyan-500 selection:text-black print:bg-white print:text-black">
      {/* Top Sticky Header (Hidden on Print) */}
      <header className="sticky top-0 z-40 bg-[#09090b]/85 backdrop-blur-md border-b border-zinc-800/80 px-4 sm:px-8 h-16 flex items-center justify-between print:hidden">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to Portfolio</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-medium transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="sm:hidden">Save PDF</span>
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>

          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-[880px] mx-auto px-4 sm:px-8 py-8 sm:py-10 print:p-0 print:max-w-none">
        {/* Sub-bar Action Note */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-xs font-mono text-zinc-400 print:hidden">
          <span>
            Web résumé &bull; The{" "}
            <Link href="/" className="text-cyan-400 hover:underline">
              portfolio
            </Link>{" "}
            has live system sandboxes.
          </span>
        </div>

        {/* Exact Format Web Resume Sheet */}
        <article className="resume-sheet bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-6 sm:p-11 shadow-2xl space-y-5 text-[13.5px] leading-[1.45] print:bg-white print:text-black print:border-0 print:shadow-none print:rounded-none print:p-0">
          {/* Centered Header */}
          <header className="text-center pb-1">
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight print:text-black print:text-2xl">
              {personal.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-2.5 gap-y-1.5 mt-2 text-xs text-zinc-300 print:text-zinc-800">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-zinc-600 underline-offset-2 print:text-black print:no-underline"
              >
                <Linkedin className="w-3.5 h-3.5 text-sky-400 print:text-black" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline text-zinc-600 print:inline print:text-zinc-400">|</span>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-zinc-600 underline-offset-2 print:text-black print:no-underline"
              >
                <Mail className="w-3.5 h-3.5 text-red-400 print:text-black" />
                <span>{personal.email}</span>
              </a>
              <span className="hidden sm:inline text-zinc-600 print:inline print:text-zinc-400">|</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan-400 transition-colors underline decoration-zinc-600 underline-offset-2 print:text-black print:no-underline"
              >
                <Github className="w-3.5 h-3.5 text-white print:text-black" />
                <span>GitHub</span>
              </a>
            </div>
          </header>

            {/* Education */}
            <section>
              <h2 className="text-base font-semibold text-white border-b border-zinc-700/80 pb-0.5 mb-2 print:text-black print:border-black print:text-sm">
                Education
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                <span className="font-semibold text-white print:text-black">
                  {personal.education.institution}
                </span>
                <span className="font-semibold text-zinc-200 print:text-black">
                  {personal.education.location}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 italic text-zinc-300 print:text-zinc-800">
                <span>{personal.education.degree}</span>
                <span>{personal.education.graduation}</span>
              </div>
              <div className="text-zinc-300 mt-0.5 print:text-zinc-800">
                <span className="font-semibold text-zinc-100 print:text-black">Specialisation:</span>{" "}
                {personal.education.specialisation}
              </div>
            </section>

            {/* Experience */}
            <section>
              <h2 className="text-base font-semibold text-white border-b border-zinc-700/80 pb-0.5 mb-2.5 print:text-black print:border-black print:text-sm">
                Experience
              </h2>
              <div className="space-y-3.5 print:space-y-2.5">
                {/* Nagarro - Software Engineer */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                    <div>
                      <span className="font-semibold text-white print:text-black">Nagarro</span>
                      <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                      <span className="italic text-zinc-300 print:text-zinc-800">Software Engineer</span>
                    </div>
                    <span className="font-semibold text-zinc-200 text-xs sm:text-[13px] print:text-black">
                      October 2026 - Present
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Architected and deployed autonomous <strong className="text-white print:text-black">AI agents</strong> and custom{" "}
                      <strong className="text-white print:text-black">MCP (Model Context Protocol) servers</strong> integrated with{" "}
                      <strong className="text-white print:text-black">FastAPI</strong> microservices, automating multi-tool orchestration and reducing manual engineering workflow turnaround time by{" "}
                      <strong className="text-white print:text-black">35%</strong>.
                    </li>
                    <li>
                      Engineered structured <strong className="text-white print:text-black">prompt engineering</strong> pipelines and performed domain-specific{" "}
                      <strong className="text-white print:text-black">LLM fine-tuning</strong>, improving response accuracy by{" "}
                      <strong className="text-white print:text-black">25%</strong> and reducing hallucination rates across enterprise GenAI applications.
                    </li>
                  </ul>
                </div>

                {/* Nagarro - Associate Software Engineer */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                    <div>
                      <span className="font-semibold text-white print:text-black">Nagarro</span>
                      <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                      <span className="italic text-zinc-300 print:text-zinc-800">Associate Software Engineer</span>
                    </div>
                    <span className="font-semibold text-zinc-200 text-xs sm:text-[13px] print:text-black">
                      July 2025 - October 2026
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Built &amp; maintained end-to-end <strong className="text-white print:text-black">ETL/ELT</strong> data pipelines on{" "}
                      <strong className="text-white print:text-black">Azure</strong> using{" "}
                      <strong className="text-white print:text-black">Python, PySpark, and SQL</strong>, processing 50+ GB/day of structured and semi-structured data from multiple sources into{" "}
                      <strong className="text-white print:text-black">Azure Data Lake / Azure SQL</strong>, improving data availability for analytics by 30%.
                    </li>
                    <li>
                      Optimized <strong className="text-white print:text-black">PySpark</strong> transformations and{" "}
                      <strong className="text-white print:text-black">SQL</strong> queries by implementing partitioning, caching, and efficient joins, reducing pipeline runtime by 40% and lowering compute cost on{" "}
                      <strong className="text-white print:text-black">Azure Databricks</strong> while ensuring data quality and reliability.
                    </li>
                  </ul>
                </div>

                {/* IIT Kharagpur */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                    <div>
                      <span className="font-semibold text-white print:text-black">Indian Institute of Technology, Kharagpur</span>
                      <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                      <span className="italic text-zinc-300 print:text-zinc-800">Research Intern</span>
                    </div>
                    <span className="font-semibold text-zinc-200 text-xs sm:text-[13px] print:text-black">
                      October 2024
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Designed and implemented <strong className="text-white print:text-black">Generative Adversarial Networks (GANs)</strong> for synthetic image generation and built{" "}
                      <strong className="text-white print:text-black">LLM-based</strong> applications using{" "}
                      <strong className="text-white print:text-black">Retrieval-Augmented Generation (RAG)</strong> to improve domain-specific query relevance.
                    </li>
                    <li>
                      Developed an Image Generator using GANs, showcasing advanced capabilities in deep learning and computer vision.
                    </li>
                  </ul>
                </div>

                {/* IBM */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                    <div>
                      <span className="font-semibold text-white print:text-black">IBM</span>
                      <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                      <span className="italic text-zinc-300 print:text-zinc-800">Project Intern</span>
                    </div>
                    <span className="font-semibold text-zinc-200 text-xs sm:text-[13px] print:text-black">
                      June 2024 - July 2024
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Developed an ML framework using LSTM and CNN models for predictive maintenance, enabling real-time analysis of data points, which resulted in a{" "}
                      <strong className="text-white print:text-black">30% reduction in repair costs</strong>.
                    </li>
                    <li>
                      Utilized TensorFlow and Scikit-learn to develop and train predictive models, achieving a 95% accuracy rate and reducing{" "}
                      <strong className="text-white print:text-black">processing time by 30%</strong>, leveraging cutting-edge machine learning frameworks.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h2 className="text-base font-semibold text-white border-b border-zinc-700/80 pb-0.5 mb-2 print:text-black print:border-black print:text-sm">
                Technical Skills
              </h2>
              <div className="space-y-1 text-zinc-300 print:text-zinc-900">
                <div>
                  <strong className="text-white print:text-black">Languages:</strong>{" "}
                  Python, Java, C, C++, R, TypeScript, JavaScript, Bash
                </div>
                <div>
                  <strong className="text-white print:text-black">Technologies &amp; Frameworks:</strong>{" "}
                  GenAI, LLM Fine-Tuning, RAG, MCP (Model Context Protocol), NLP, TensorFlow, PyTorch, Keras, Scikit-learn, OpenCV, NumPy, Matplotlib, PySpark, Databricks, Apache Spark, FastAPI, Django, Next.js, React.js, Node.js, Express.js, Angular, Git
                </div>
                <div>
                  <strong className="text-white print:text-black">Cloud/Database:</strong>{" "}
                  Docker, Kubernetes, Azure, AWS, GCP, DevOps, CI/CD, Jenkins, SQL, MongoDB, PostgreSQL, SQL Server, Snowflake, Salesforce
                </div>
                <div>
                  <strong className="text-white print:text-black">Certifications:</strong>{" "}
                  <strong className="text-zinc-100 print:text-black">
                    Databricks Certified: Generative AI Associate, Databricks Certified: Data Engineer Associate, Microsoft Certified (AI-102): Azure AI Engineer Associate, AWS Academy Graduate: AWS Academy Cloud Foundations,
                  </strong>{" "}
                  Hands-on approach to AI for real-world applications- IIT KGP, Supervised Machine Learning- IBM, Programming with JavaScript- Meta, Exploratory Data Analysis for Machine Learning- IBM
                </div>
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-base font-semibold text-white border-b border-zinc-700/80 pb-0.5 mb-2.5 print:text-black print:border-black print:text-sm">
                Projects
              </h2>
              <div className="space-y-3 print:space-y-2">
                <div>
                  <div>
                    <span className="font-semibold text-white print:text-black">
                      FineEase - Simplifying Financial Decisions
                    </span>
                    <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                    <span className="italic text-zinc-300 print:text-zinc-800">Flask, Python</span>
                  </div>
                  <ul className="mt-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Developed an intelligent banking platform with{" "}
                      <strong className="text-white print:text-black">Machine Learning</strong> and NLP to offer{" "}
                      <strong className="text-white print:text-black">personalized financial recommendations</strong> for{" "}
                      <strong className="text-white print:text-black">
                        500+ loan and account options, sentiment analysis of 1,000+ user reviews, and real-time market forecasting
                      </strong>
                      , improving decision-making through an interactive UI and EMI calculator.
                    </li>
                  </ul>
                </div>

                <div>
                  <div>
                    <span className="font-semibold text-white print:text-black">
                      Face Detection Attendance System
                    </span>
                    <span className="text-zinc-500 mx-1.5 print:text-zinc-600">|</span>
                    <span className="italic text-zinc-300 print:text-zinc-800">Java, OpenCV</span>
                  </div>
                  <ul className="mt-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                    <li>
                      Created an automated attendance system with real-time face detection using a custom Haar Cascade classifier and OpenCV, boosting{" "}
                      <strong className="text-white print:text-black">accuracy by 40%</strong> and cutting{" "}
                      <strong className="text-white print:text-black">processing time by 60%</strong>.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Achievements & Extracurriculars */}
            <section>
              <h2 className="text-base font-semibold text-white border-b border-zinc-700/80 pb-0.5 mb-2 print:text-black print:border-black print:text-sm">
                Achievements &amp; Extracurriculars
              </h2>
              <ul className="space-y-1 list-disc pl-5 text-zinc-300 print:text-zinc-900">
                <li>
                  <strong className="text-white print:text-black">
                    Achieved top 5% merit in the IIT Kharagpur AI4ICPS by IIT KGP
                  </strong>
                  , excelling in cloud computing and machine learning.
                </li>
                <li>
                  Core member of the{" "}
                  <strong className="text-white print:text-black">
                    Microsoft Technical Community&rsquo;s Management and Event Team (2023&ndash;2025)
                  </strong>
                  , organizing and coordinating technical workshops, speaker sessions, and hackathons.
                </li>
              </ul>
            </section>
          </article>
      </main>
    </div>
  );
}
