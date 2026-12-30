import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <SelectedWorkSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <FooterSection />
    </>
  );
}
