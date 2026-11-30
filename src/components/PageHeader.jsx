import { motion, useReducedMotion } from "framer-motion";

// Top-of-page header for standalone routes that don't already have their
// own section header to reuse (Careers, Contact). Renders a real <h1> —
// animates in on load (`animate`, not `whileInView`) since it's always
// above the fold when its page mounts.
//
// `image` is optional — pass it to get a full-bleed photo banner with the
// heading scrimmed over the bottom instead of plain centered text. Keeps
// the plain layout as the default so headers that don't have a fitting
// photo (e.g. nothing was worth hotlinking for them) don't fake one.
export default function PageHeader({ eyebrow, title, highlight, description, image, imageAlt }) {
  const shouldReduceMotion = useReducedMotion();

  const heading = (
    <>
      <p className="mb-3 text-sm font-medium tracking-wide text-brand-cyan">{eyebrow}</p>
      <h1 className="mx-auto max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl">
        <span className="font-light">{title} </span>
        {highlight && (
          <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet bg-clip-text font-semibold text-transparent">
            {highlight}
          </span>
        )}
      </h1>
    </>
  );

  if (image) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 pt-10 lg:px-10 lg:pt-14">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_80px_-30px_rgba(62,200,255,0.25)]"
        >
          <motion.img
            src={image}
            alt={imageAlt || ""}
            initial={shouldReduceMotion ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="h-[20rem] w-full object-cover sm:h-[24rem] lg:h-[28rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/10"
          />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-8 text-center sm:px-10 sm:pb-10">
            {heading}
            {description && (
              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80">
                {description}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1400px] px-6 pb-4 pt-16 text-center lg:px-10 lg:pt-20"
    >
      {heading}
      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/70">
          {description}
        </p>
      )}
    </motion.div>
  );
}
