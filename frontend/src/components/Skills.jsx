import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Sparkles, RefreshCw } from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8000/api"}/skills/`;

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSkills = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL);
      setSkills(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Skills API error:", err);
      setError("Unable to load skills. Please check the backend server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  return (
   
<section
  id="skills"
  style={{
    paddingTop: "56px",
    paddingBottom: "112px",
  }}
  className="relative isolate w-full overflow-hidden bg-[#050807] px-5 sm:px-8 lg:px-12"
>

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.07] blur-[150px]" />

      <div className="relative mx-auto w-full max-w-screen-2xl">
        {/* CENTERED HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex w-full flex-col items-center text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-emerald-400" />

            <p className="text-xs font-semibold tracking-[0.35em] text-emerald-400">
              MY TECH STACK
            </p>

            <span className="h-px w-10 bg-emerald-400" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Tech <span className="text-emerald-400">Arsenal.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-center leading-8 text-gray-400">
            A collection of technologies and tools I explore to build
            intelligent applications and modern software.
          </p>

          <div className="mt-6 h-1 w-20 rounded-full bg-emerald-400" />
        </motion.div>

        {/* LOADING */}
        {loading && (
          <div className="py-28 text-center text-emerald-400">
            Loading floating skills...
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="mx-auto mt-16 max-w-xl rounded-2xl border border-red-400/20 bg-red-400/5 p-8 text-center">
            <p className="text-red-300">{error}</p>

            <button
              onClick={fetchSkills}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-red-400/30 px-5 py-2 text-red-300 hover:bg-red-400/10"
            >
              <RefreshCw size={15} />
              Try Again
            </button>
          </div>
        )}

        {/* FLOATING SKILLS */}
        {!loading && !error && skills.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 flex items-center justify-center gap-2 text-sm text-emerald-300"
            >
              <Sparkles size={16} />
              {skills.length} Technologies · Continuously Learning
            </motion.div>

            {/* FULL WIDTH CENTERED BUBBLE CLOUD */}
            <div className="relative mx-auto mt-12 flex min-h-[600px] w-full items-center justify-center overflow-hidden rounded-3xl border border-emerald-400/10 bg-emerald-400/[0.015] px-4 py-16 sm:px-8">
              {/* Central ambient glow */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/[0.07] blur-[110px]" />

              {/* Responsive centered grid */}
              <div className="relative z-10 grid w-full grid-cols-2 justify-items-center gap-x-3 gap-y-12 sm:grid-cols-3 sm:gap-x-5 md:grid-cols-4 md:gap-x-8 lg:grid-cols-5 xl:grid-cols-6">
                {skills.map((skill, index) => {
                  const size = 112 + (index % 3) * 8;
                  const duration = 3.5 + (index % 5) * 0.6;
                  const delay = (index % 7) * 0.25;

                  return (
                    <motion.div
                      key={skill.id ?? `${skill.category}-${skill.name}`}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      animate={{
                        y: [0, -13, 0, 11, 0],
                        x: [0, 4, 0, -4, 0],
                      }}
                      transition={{
                        opacity: {
                          duration: 0.6,
                          delay: delay,
                        },
                        scale: {
                          duration: 0.6,
                          delay: delay,
                        },
                        y: {
                          duration: duration,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: delay,
                        },
                        x: {
                          duration: duration + 1,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: delay,
                        },
                      }}
                      whileHover={{
                        scale: 1.12,
                        transition: { duration: 0.25 },
                      }}
                      className="group relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-emerald-300/40 bg-gradient-to-br from-emerald-300/[0.18] via-emerald-500/[0.08] to-transparent shadow-[inset_0_0_22px_rgba(52,211,153,0.12),0_0_20px_rgba(0,255,157,0.07)] backdrop-blur-xl transition-all duration-500 hover:border-emerald-300/80 hover:shadow-[inset_0_0_30px_rgba(52,211,153,0.2),0_0_35px_rgba(0,255,157,0.25)]"
                      style={{
                        width: size,
                        height: size,
                      }}
                    >
                      {/* Bubble highlight */}
                      <div className="pointer-events-none absolute left-[20%] top-[15%] h-5 w-10 rotate-[-35deg] rounded-full bg-white/25 blur-[5px]" />

                      {/* Inner glass ring */}
                      <div className="pointer-events-none absolute inset-2 rounded-full border border-white/10" />

                      {/* Skill content */}
                      <div className="relative z-10 flex flex-col items-center gap-2 px-2 text-center">
                        <span className="break-words text-sm font-semibold text-emerald-100 drop-shadow-[0_0_8px_rgba(0,255,157,0.65)] sm:text-base">
                          {skill.name}
                        </span>

                        <span className="text-[9px] text-emerald-200/60">
                          {skill.category || "Technology"}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* EMPTY */}
        {!loading && !error && skills.length === 0 && (
          <p className="mt-16 text-center text-gray-400">
            No skills found in the database.
          </p>
        )}
      </div>
    </section>
  );
}

export default Skills;
