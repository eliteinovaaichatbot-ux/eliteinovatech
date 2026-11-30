import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CloudUpload, Code2, Lightbulb, Play, Workflow } from "lucide-react";
import { MotionLink } from "./MotionLink";
import collaborativeOffice from "../assets/Collaborative Coding in a Modern Tech Office.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const serviceHighlights = [
  { label: "Custom Development", icon: Code2 },
  { label: "Cloud Solutions", icon: CloudUpload },
  { label: "IT Consulting", icon: Lightbulb },
  { label: "Digital Transformation", icon: Workflow },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero relative flex min-h-[calc(100svh-5.5rem)] items-center">
      <div aria-hidden="true" className="hero-visual pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="hero-visual__image absolute inset-0"
          style={{ backgroundImage: `url("${collaborativeOffice}")` }}
        />
        <div className="hero-visual__mesh absolute inset-0" />
        <div className="hero-visual__overlay absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 py-10 lg:px-10 lg:py-8">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="max-w-[700px]"
        >
          <motion.p
            variants={itemVariants}
            className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-brand-cyan uppercase sm:gap-3 sm:text-sm"
          >
            <span>Innovate</span>
            <span aria-hidden="true" className="text-brand-violet">•</span>
            <span>Develop</span>
            <span aria-hidden="true" className="text-brand-violet">•</span>
            <span>Transform</span>
            <span aria-hidden="true" className="ml-1 h-px w-10 bg-brand-cyan/60 sm:w-16" />
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-[clamp(3rem,7vw,6rem)] leading-[0.99] font-light tracking-[-0.05em]"
          >
            <span className="block">
              Turning{" "}
              <span className="bg-gradient-to-r from-brand-cyan to-brand-violet bg-clip-text font-semibold text-transparent">
                Ideas
              </span>
            </span>
            <span className="block">
              into <span className="font-semibold">Impact</span>
              <span className="font-semibold text-brand-violet">.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-[570px] text-base leading-[1.5] text-white/80 sm:text-lg"
          >
            We build <strong className="font-semibold text-white">custom web, mobile and cloud software</strong>{" "}
            that performs for your users today and scales with your business tomorrow.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-6 flex flex-wrap items-center gap-4">
            <MotionLink
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              to="/services"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(62,200,255,0.35)] transition hover:brightness-110"
            >
              Explore Our Solutions <ArrowRight size={16} />
            </MotionLink>
            <MotionLink
              whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.12)" }}
              whileTap={{ scale: 0.96 }}
              to="/contact"
              className="flex items-center gap-3 rounded-full border border-white/45 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition"
            >
              Let&apos;s Build Together
              <span className="grid h-6 w-6 place-items-center rounded-full border border-white/35 bg-white/10">
                <Play size={10} fill="currentColor" />
              </span>
            </MotionLink>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3"
            aria-label="Our services"
          >
            {serviceHighlights.map(({ label, icon: Icon }, index) => (
              <div
                key={label}
                className={`flex items-center gap-2.5 text-white/75 ${index < serviceHighlights.length - 1 ? "sm:border-r sm:border-white/15 sm:pr-5" : ""}`}
              >
                <Icon size={20} strokeWidth={1.7} className="shrink-0 text-brand-cyan" aria-hidden="true" />
                <span className="max-w-[7.5rem] text-xs leading-tight sm:text-sm">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
