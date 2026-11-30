import { motion, useReducedMotion } from "framer-motion";
import { Layers, ShieldCheck, SquareArrowOutUpRight } from "lucide-react";
import BrandEcosystem from "../components/BrandEcosystem";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

const ECOSYSTEM_POINTS = [
  {
    title: "Built and run by Eliteinova Tech",
    description:
      "Both platforms are designed, developed, and maintained in-house by our own team — not outsourced white-label products.",
    icon: Layers,
  },
  {
    title: "The same quality standard",
    description:
      "Independent platforms serving different needs, held to the same engineering and support standard as the custom work we build for clients.",
    icon: ShieldCheck,
  },
  {
    title: "Each site stands on its own",
    description:
      "Matrimony and Properties are separate products with their own domains — visiting one never signs you up for the other.",
    icon: SquareArrowOutUpRight,
  },
];

export default function BrandsPage() {
  const shouldReduceMotion = useReducedMotion();
  useDocumentMeta(
    "Our Brand Ecosystem | EliteInnova Matrimony & Properties",
    "Eliteinova Tech's consumer brand ecosystem — EliteInnova Matrimony, a trust-first matchmaking platform, and EliteInnova Properties, a transparent real estate marketplace."
  );

  return (
    <div className="pt-6 lg:pt-10">
      <div className="mx-auto max-w-[1400px] px-6 pb-4 text-center lg:px-10">
        <p className="mx-auto max-w-2xl text-[15px] leading-relaxed text-white/70">
          Beyond client projects, Eliteinova Tech operates its own consumer
          platforms — built with the same engineering discipline we bring to
          every custom build.
        </p>
      </div>

      <BrandEcosystem includeHeading />

      <div className="mx-auto max-w-[1400px] px-6 pb-24 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid gap-5 border-t border-white/10 pt-12 sm:grid-cols-3 lg:pt-16"
        >
          {ECOSYSTEM_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.18)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 text-brand-cyan">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{point.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
