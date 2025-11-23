import { AboutMe } from "../Components/AboutMe"
import { ContactSection } from "../Components/ContactSection"
import { Footer } from "../Components/Footer"
import { HomeSection } from "../Components/HomeSection"
import { Navbar } from "../Components/Navbar"
import { ProjectsSection } from "../Components/ProjectsSection"
import { SkillsSection } from "../Components/SkillsSection"
import { StarBackground } from "../Components/StarBackground"
import { ThemeToggle } from "../Components/ThemeToggle"

export const Home = () => {
  return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

    {/* Theme toggle */}
      <ThemeToggle />
    {/* background effects */}
      <StarBackground/>
    {/* NavBar */}
      <Navbar />
    {/* Main Content */}
      <main>
        <HomeSection />
        <AboutMe />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    {/* Footer */}
      <Footer />
  </div>
}