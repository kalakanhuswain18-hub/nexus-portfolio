
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Clapperboard,
  ShieldCheck,
  CreditCard,
  Users,
} from "lucide-react";

const projects = [
  {
    title: "MechNova V1.0",
    category: "Predictive Maintenance AI",
    description:
      "An industrial AI platform designed to predict machine failures and estimate Remaining Useful Life using machine learning.",
    technologies: ["Python", "XGBoost", "FastAPI", "React", "MySQL"],
    icon: BrainCircuit,
    number: "01",
    link: "https://github.com/kalakanhuswain18-hub/MechNova-V1.0",
    linkType: "GitHub Repository",
  },
  {
    title: "CineWorld AI 1.0",
    category: "Movie Recommendation System",
    description:
      "A movie recommendation project built using TMDB movie and credits datasets to explore intelligent recommendations.",
    technologies: ["Python", "Machine Learning", "MySQL", "Docker", "MLflow"],
    icon: Clapperboard,
    number: "02",
    link: "https://github.com/kalakanhuswain18-hub/CineWorld-AI-1.0",
    linkType: "GitHub Repository",
  },
  {
    title: "NetworkSecurity",
    category: "Phishing Detection",
    description:
      "A machine learning project focused on identifying phishing websites using website-related features.",
    technologies: ["Python", "Scikit-learn", "MongoDB", "Pandas"],
    icon: ShieldCheck,
    number: "03",
    link: "https://networksecurity-seven.vercel.app/",
    linkType: "Live Demo",
  },
  {
    title: "Transaction Fraud Detection",
    category: "Financial Security AI",
    description:
      "A fraud detection project focused on identifying suspicious transactions using machine learning and imbalanced-data techniques.",
    technologies: ["Python", "Scikit-learn", "SMOTE", "Pandas"],
    icon: CreditCard,
    number: "04",
    link: "https://credit-fraud-detection-frontend-eight.vercel.app/",
    linkType: "Live Demo",
  },
  {
    title: "CrowdShield",
    category: "Computer Vision",
    description:
      "A computer vision project using object detection, tracking, and heatmaps for crowd monitoring.",
    technologies: ["Python", "YOLOv8", "OpenCV", "FastAPI"],
    icon: Users,
    number: "05",
    link: "https://github.com/kalakanhuswain18-hub/CrowdShield",
    linkType: "GitHub Repository",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050807] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-screen-2xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-emerald-400" />
            <p className="text-xs font-semibold tracking-[0.35em] text-emerald-400">
              MY WORK
            </p>
            <span className="h-px w-10 bg-emerald-400" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Featured <span className="text-emerald-400">Projects.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-400">
            A selection of AI, machine learning, and software development
            projects that reflect my learning and engineering journey.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-emerald-400" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a110e] p-7 transition-all duration-300 hover:border-emerald-400/40 hover:shadow-[0_0_35px_rgba(0,255,157,0.08)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/[0.04] blur-3xl transition-all duration-500 group-hover:bg-emerald-400/[0.10]" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-semibold tracking-widest text-gray-600">
                    {project.number}
                  </span>
                </div>

                <div className="relative mt-7">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    {project.category}
                  </p>

                  <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-emerald-300">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>
                </div>

                <div className="relative mt-auto pt-7">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400 transition-colors group-hover:border-emerald-400/20 group-hover:text-emerald-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Explore Project Button */}
                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Explore ${project.title} - ${project.linkType}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.07] px-5 py-3 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-400 hover:text-black hover:shadow-[0_0_25px_rgba(0,255,157,0.18)]"
                    >
                      Explore Project
                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>

                    <p className="mt-3 text-center text-[11px] tracking-wide text-gray-500">
                      {project.linkType}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
