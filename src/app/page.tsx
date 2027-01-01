import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";

const SITE_URL = "https://mattekudacy.is-a.dev";

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Cyrus Mante",
    url: SITE_URL,
    image: `${SITE_URL}/images/me-cropped.jpg`,
    description: "ML Engineer specializing in machine learning, deep learning, and intelligent system architecture.",
    jobTitle: "ML Engineer",
    sameAs: [
      "https://github.com/mattekudacy",
      "https://linkedin.com/in/cyrusmante",
    ],
  },
};

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <HeroSection>
        <ProjectsSection />
        <BlogSection />
        <ContactSection />
      </HeroSection>
    </div>
  );
}
