import Hero from "../components/Hero";
import BrandEcosystem from "../components/BrandEcosystem";
import ServicesIntro from "../components/ServicesIntro";
import AboutSection from "../components/AboutSection";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

// Home is a short teaser/funnel, not a full dump of every section — the
// detailed breakdowns (features, product categories, web/app showcase, full
// tech stack) live on their own routes (/services, /about) now, so clicking
// through from a teaser actually leads to more, not a repeat of the same
// content under a different URL.
export default function HomePage() {
  useDocumentMeta(
    "Eliteinova Tech Pvt Ltd | Custom Web & Mobile App Development",
    "Eliteinova Tech Pvt Ltd builds tailor-made web applications, mobile apps, e-commerce platforms and SEO-friendly websites for businesses in Chennai, India and beyond."
  );

  return (
    <>
      <Hero />
      <BrandEcosystem />
      <ServicesIntro />
      <AboutSection />
    </>
  );
}
