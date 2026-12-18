import { motion } from "framer-motion"
import cv from '../assets/CV_Andres_Valdez_Tirado.pdf'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay },
  }),
};

const Hero = () => {
  const motionProps = (delay) => ({ variants: fadeUp, initial: "hidden", animate: "show", custom: delay });

  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center py-20">
      <div className="max-w-3xl">
        <motion.div className="relative mb-6 inline-flex" {...motionProps(0)}>
          {/* Soft gradient glow that slowly breathes */}
          <span
            className="absolute -inset-1 rounded-full bg-gradient-accent opacity-40 blur-lg motion-safe:animate-breathe"
            aria-hidden="true"
          />
          {/* Gradient border: 1px gradient shell around an opaque pill */}
          <p className="relative rounded-full bg-gradient-accent p-px">
            <span className="block rounded-full bg-bg">
              <span className="flex items-center gap-2.5 rounded-full bg-green-500/10 light:bg-transparent px-4 py-1.5 text-sm font-medium text-green-300 light:text-green-800">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                </span>
                Available for work
              </span>
            </span>
          </p>
        </motion.div>

        <motion.h1
          className="text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl"
          {...motionProps(0.1)}
        >
          Andrés Valdez
        </motion.h1>

        <motion.p
          className="mt-4 text-2xl text-fg-muted sm:text-3xl"
          {...motionProps(0.2)}
        >
          Frontend <span className="text-gradient font-medium">Developer</span>
        </motion.p>

        <motion.p
          className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted"
          {...motionProps(0.3)}
        >
          Building scalable, responsive web experiences with React and
          TypeScript. 7+ years turning designs into pixel-perfect interfaces
          for global platforms.
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap items-center gap-3" {...motionProps(0.4)}>
          <a
            href="#about"
            className="rounded-lg bg-gradient-accent px-5 py-2.5 text-sm font-medium text-(--on-accent) hover:opacity-90 transition-opacity"
          >
            About me
          </a>
          <a
            href={cv}
            download
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-fg hover:bg-surface"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
