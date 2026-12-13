import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

import { ArrowDown, Sparkles as SparkIcon, ArrowUpRight } from "lucide-react";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.5-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.8 2.2 3.4 1.57.1-.73.39-1.23.7-1.52-2.5-.29-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.45.11-3.01 0 0 .95-.3 3.08 1.16a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.16 3.08-1.16.61 1.56.23 2.72.11 3.01.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.26-5.14 5.55.4.35.75 1.04.75 2.1v3.13c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.96V9h2.97v9.5ZM6.44 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 18.5h-2.97v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.74V9h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.58 1.99 3.58 4.57v5.17Z" />
    </svg>
  );
}

// NEURAL NETWORK GEOMETRY

function createNeuralNetwork() {
  const count = 180;
  const radius = 1.25;
  const points = [];

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ringRadius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * i;

    points.push(
      new THREE.Vector3(
        Math.cos(angle) * ringRadius * radius,
        y * radius,
        Math.sin(angle) * ringRadius * radius,
      ),
    );
  }

  const nodePositions = [];
  const linePositions = [];

  points.forEach((point, index) => {
    nodePositions.push(point.x, point.y, point.z);

    const nearest = points
      .map((other, otherIndex) => ({
        index: otherIndex,
        distance: point.distanceTo(other),
      }))
      .filter(
        (item) =>
          item.index !== index && item.distance < 0.48 && item.index > index,
      )
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 4);

    nearest.forEach(({ index: otherIndex }) => {
      const other = points[otherIndex];

      linePositions.push(point.x, point.y, point.z, other.x, other.y, other.z);
    });
  });

  const nodesGeometry = new THREE.BufferGeometry();
  nodesGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(nodePositions, 3),
  );

  const linesGeometry = new THREE.BufferGeometry();
  linesGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3),
  );

  return { nodesGeometry, linesGeometry };
}

// 3D NEURAL NETWORK

function NeuralNetworkSphere() {
  const groupRef = useRef(null);
  const glowRef = useRef(null);

  const { nodesGeometry, linesGeometry } = useMemo(
    () => createNeuralNetwork(),
    [],
  );

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.2) * 0.04;
    }

    if (glowRef.current) {
      glowRef.current.material.opacity =
        0.035 + Math.sin(state.clock.elapsedTime * 1.5) * 0.012;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.04} floatIntensity={0.12}>
      <group ref={groupRef}>
        <mesh ref={glowRef}>
          <sphereGeometry args={[1.38, 32, 32]} />
          <meshBasicMaterial
            color="#00ff88"
            transparent
            opacity={0.035}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        <lineSegments geometry={linesGeometry}>
          <lineBasicMaterial
            color="#00ff9d"
            transparent
            opacity={0.58}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        <points geometry={nodesGeometry}>
          <pointsMaterial
            color="#39ff9a"
            size={0.045}
            transparent
            opacity={0.95}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        <mesh>
          <icosahedronGeometry args={[0.88, 2]} />
          <meshBasicMaterial
            color="#00ff88"
            wireframe
            transparent
            opacity={0.1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#00ff9d" transparent opacity={0.55} />
        </mesh>
      </group>
    </Float>
  );
}

// HERO SECTION

function Hero() {
  return (
    <section
  id="home"
  className="relative flex min-h-screen items-start overflow-hidden bg-[#050807] px-6 pt-24 md:px-12 md:pt-24 lg:px-20 lg:pt-20"
>
      <div className="animated-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="ambient-glow left-1/3 top-1/4" />

      <div className="hero-content relative z-10 grid w-full min-w-0 items-center gap-10 md:grid-cols-2 lg:gap-12">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 min-w-0"
        >
          {/* BADGE */}
          <div className="mb-7 mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs tracking-widest text-emerald-400">
            <SparkIcon size={14} className="shrink-0" />
            <span>BUILDING INTELLIGENT FUTURES</span>
          </div>

          <p className="mb-2 text-lg text-gray-400">Hello, I'm</p>

          {/* NAME */}
          <motion.h2
            animate={{
              color: ["#34d399", "#22d3ee", "#34d399"],
              textShadow: [
                "0 0 5px rgba(52,211,153,0.15)",
                "0 0 22px rgba(34,211,238,0.35)",
                "0 0 5px rgba(52,211,153,0.15)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mb-5 break-words text-2xl font-bold leading-relaxed tracking-wide sm:text-3xl"
          >
            Kalakanhu Swain
          </motion.h2>

          {/* MAIN HEADING */}
          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white md:text-6xl lg:text-7xl">
            AI That
            <br />
            Thinks
            <motion.span
              animate={{ color: ["#34d399", "#22d3ee", "#34d399"] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              .
            </motion.span>
            <br />
            Systems That
            <br />
            <motion.span
              animate={{ color: ["#34d399", "#22d3ee", "#34d399"] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Scale.
            </motion.span>
          </h1>

          <p className="mt-5 text-base font-semibold leading-relaxed text-gray-300 sm:text-lg">
            AI/ML Engineer <span className="text-emerald-400">|</span> NLP
            Developer
          </p>

          <p className="mt-4 max-w-lg text-base leading-8 text-gray-400">
            Exploring machine learning, intelligent systems and the future of
            applied AI. Turning ideas into practical technology.
          </p>

          {/* ONLY SOCIAL LINKS */}
          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
            <span className="text-xs font-medium tracking-[0.2em] text-gray-500">
              CONNECT
            </span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium leading-normal text-gray-300 transition hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-400"
            >
              <GithubIcon />
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium leading-normal text-gray-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              <LinkedInIcon />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - 3D NETWORK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative mx-auto h-[320px] w-full max-w-[550px] sm:h-[420px] md:h-[480px] lg:h-[550px]"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[100px]" />

          <Canvas
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              powerPreference: "low-power",
              alpha: true,
            }}
            camera={{
              position: [0, 0, 4.5],
              fov: 40,
            }}
          >
            <ambientLight intensity={0.5} />

            <pointLight position={[2, 2, 3]} intensity={2} color="#00ff9d" />

            <NeuralNetworkSphere />

            <Sparkles
              count={45}
              scale={3.8}
              size={1.5}
              speed={0.2}
              color="#00ff9d"
              opacity={0.55}
            />
          </Canvas>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-emerald-400"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}

export default Hero;
