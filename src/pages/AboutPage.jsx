import AboutSection from "../components/AboutSection";
import AboutDetail from "../components/AboutDetail";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function AboutPage() {
  useDocumentMeta(
    "About Us | Eliteinova Tech Pvt Ltd",
    "Eliteinova Tech Pvt Ltd turns innovative ideas into powerful software solutions. Learn what sets our approach apart and the technologies our team builds with."
  );

  return (
    <div className="pt-6 lg:pt-10">
      <AboutSection includeHeading />
      <AboutDetail />
    </div>
  );
}
