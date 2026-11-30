import ServicesIntro from "../components/ServicesIntro";
import FeaturesSection from "../components/FeaturesSection";
import ProductCategoriesSection from "../components/ProductCategoriesSection";
import WebAppShowcaseSection from "../components/WebAppShowcaseSection";
import ServicesAndTechnologySection from "../components/ServicesAndTechnologySection";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function ServicesPage() {
  useDocumentMeta(
    "Web & Mobile App Development Services | Eliteinova Tech",
    "Explore Eliteinova Tech's full range of services — custom web application design, e-commerce development, mobile apps, SEO, UI/UX redesign, speed optimization, and the technologies we build with."
  );

  return (
    <div className="pt-6 lg:pt-10">
      <ServicesIntro includeHeading />
      <FeaturesSection />
      <ProductCategoriesSection />
      <WebAppShowcaseSection />
      <ServicesAndTechnologySection />
    </div>
  );
}
