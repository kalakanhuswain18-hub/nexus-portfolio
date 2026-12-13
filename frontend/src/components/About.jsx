
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Rocket,
  GraduationCap,
  Database,
  Network,
} from "lucide-react";

const highlights = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Machine Learning",
    description:
      "Building intelligent models and exploring practical machine learning applications using Python and Scikit-learn.",
    tags: ["Python", "Scikit-learn", "XGBoost"],
  },
  {
    icon: Code2,
    number: "02",
    title: "Full Stack Development",
    description:
      "Developing modern web applications using React, FastAPI and database technologies.",
    tags: ["React", "FastAPI", "MySQL"],
  },
  {
    icon: Network,
    number: "03",
    title: "Deep Learning",
    description:
      "Exploring neural networks, deep learning architectures and computer vision applications.",
    tags: ["Neural Networks", "CNN", "PyTorch"],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Applied AI & NLP",
    description:
      "Exploring natural language processing and transforming AI concepts into useful software solutions.",
    tags: ["NLP", "AI", "Applied ML"],
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative isolate w-full scroll-mt-24 overflow-hidden bg-[#070d0a] px-5 pb-32 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-36 lg:pt-36"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-cyan-500/[0.05] blur-[130px]" />

      <div className="mx-auto w-full max-w-7xl">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-16 min-w-0"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 shrink-0 bg-emerald-400" />

            <p className="text-xs font-semibold tracking-[0.35em] text-emerald-400 sm:text-sm">
              DISCOVER MY JOURNEY
            </p>
          </div>

          <motion.h2
            animate={{
              textShadow: [
                "0 0 0px rgba(52,211,153,0)",
                "0 0 22px rgba(52,211,153,0.16)",
                "0 0 0px rgba(52,211,153,0)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="max-w-full break-words text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            About{" "}
            <motion.span
              animate={{
                color: ["#34d399", "#22d3ee", "#34d399"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              Me.
            </motion.span>
          </motion.h2>

          <p className="mt-5 max-w-2xl break-words text-base leading-8 text-gray-400 sm:text-lg">
            A journey driven by curiosity, continuous learning and the ambition
            to build intelligent technology.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">

          {/* LEFT: ABOUT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            {/* Education badge */}
            <div className="mb-8 inline-flex max-w-full flex-wrap items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/[0.05] px-4 py-2.5">
              <GraduationCap
                size={22}
                className="shrink-0 text-emerald-400"
              />

              <span className="break-words text-sm font-medium text-gray-200 sm:text-base">
                Computer Science & Engineering
              </span>
            </div>

            {/* Intro heading */}
            <h3 className="max-w-xl break-words text-2xl font-semibold leading-[1.45] text-white sm:text-3xl">
              Exploring the intersection of{" "}
              <motion.span
                animate={{
                  color: ["#34d399", "#22d3ee", "#34d399"],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Intelligence, Technology
              </motion.span>{" "}
              and Innovation.
            </h3>

            {/* Description */}
            <div className="mt-7 max-w-xl space-y-5 text-base leading-8 text-gray-400 sm:text-lg">
              <p>
                I am an aspiring AI/ML Engineer and NLP Developer passionate
                about machine learning, intelligent applications and solving
                practical problems through technology.
              </p>

              <p>
                My development approach combines machine learning, backend
                engineering and modern frontend technologies to turn ideas
                into functional software projects.
              </p>

              <p>
                I believe in continuous learning, experimenting with new
                technologies and building projects that create meaningful
                impact.
              </p>
            </div>

            {/* Bottom feature cards */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/[0.04]">
                <BrainCircuit
                  size={25}
                  className="mb-3 text-emerald-400"
                />

                <h4 className="font-semibold text-white">
                  AI & ML
                </h4>

                <p className="mt-1 break-words text-sm text-gray-500">
                  Intelligent Systems
                </p>
              </div>

              <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/[0.04]">
                <Database
                  size={25}
                  className="mb-3 text-emerald-400"
                />

                <h4 className="font-semibold text-white">
                  Engineering
                </h4>

                <p className="mt-1 break-words text-sm text-gray-500">
                  Full Stack Solutions
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: EXPERTISE CARDS */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.25 },
                  }}
                  className="group relative min-w-0 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-transparent p-5 shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition duration-300 hover:border-emerald-400/40 hover:shadow-[0_12px_35px_rgba(0,255,157,0.07)] sm:p-6"
                >
                  {/* Card top */}
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400 transition duration-300 group-hover:bg-emerald-400 group-hover:text-black">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-bold tracking-[0.3em] text-emerald-400 sm:text-xs">
                        EXPERTISE {item.number}
                      </p>

                      <h4 className="break-words text-lg font-semibold leading-snug text-white sm:text-xl">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 break-words text-sm leading-7 text-gray-400 sm:text-base">
                    {item.description}
                  </p>

                  {/* Technology tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="max-w-full break-words rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1 text-xs font-medium leading-relaxed text-emerald-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Hover arrow */}
                  <div className="pointer-events-none absolute right-5 top-5 text-gray-600 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-400">
                    <span className="text-xl">↗</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
