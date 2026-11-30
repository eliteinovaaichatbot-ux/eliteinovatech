import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Eye, HeartHandshake, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import { TECHNOLOGIES } from "../content/technologies";

const REASONS = [
  {
    title: "Custom-built, not templated",
    description:
      "Every project starts from your business goals, not a one-size-fits-all theme — we design and build web and mobile experiences that fit your brand exactly.",
    icon: PenTool,
  },
  {
    title: "End-to-end support",
    description:
      "From the first wireframe to post-launch maintenance, our team stays with your product — not just the handoff.",
    icon: HeartHandshake,
  },
  {
    title: "A transparent process",
    description:
      "Clear timelines, honest estimates, and regular updates, so you always know where your project stands.",
    icon: Eye,
  },
  {
    title: "Modern, dependable technology",
    description:
      "We build with proven, modern tools — React, Node.js, Python, cloud platforms — chosen for what fits your project, not what's trendy.",
    icon: Cpu,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function AboutDetail() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-[1400px] px-6 pb-24 lg:px-10">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="border-t border-white/10 pt-12 text-center lg:pt-16"
      >
        <p className="mb-3 text-sm font-medium tracking-wide text-brand-cyan">WHY CHOOSE US</p>
        <h2 className="mx-auto max-w-2xl text-3xl leading-tight tracking-tight sm:text-4xl">
          <span className="font-light">What makes working with </span>
          <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet bg-clip-text font-semibold text-transparent">
            Eliteinova
          </span>
          <span className="font-light"> different.</span>
        </h2>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1 }}
        className="mt-10 grid gap-5 sm:grid-cols-2"
      >
        {REASONS.map((reason) => {
          const Icon = reason.icon;
          return (
            <motion.div
              key={reason.title}
              variants={cardVariants}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.18)] sm:p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 text-brand-cyan">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{reason.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 border-t border-white/10 pt-12 text-center lg:pt-16"
      >
        <p className="mb-3 text-sm font-medium tracking-wide text-brand-cyan">OUR TECH STACK</p>
        <h2 className="mx-auto max-w-xl text-2xl leading-tight tracking-tight sm:text-3xl">
          <span className="font-light">Tools and platforms we </span>
          <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet bg-clip-text font-semibold text-transparent">
            build with
          </span>
        </h2>

        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {TECHNOLOGIES.map((technology) => (
            <span
              key={technology.key}
              title={technology.name}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] p-3 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <img
                src={technology.image}
                alt={technology.name}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 object-contain"
              />
            </span>
          ))}
        </div>

        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand-cyan transition hover:text-brand-cyan/80"
        >
          See everything we build →
        </Link>
      </motion.div>
    </div>
  );
}
