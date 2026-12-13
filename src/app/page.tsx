import { About } from "@/components/sections/about"
import { Achievements } from "@/components/sections/achievements"
import { Contact } from "@/components/sections/contact"
import { EarlyAccess } from "@/components/sections/early-access"
import { Experience } from "@/components/sections/experience"
import { Footer } from "@/components/sections/footer"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { SiteNav } from "@/components/site-nav"
import { SocialRail } from "@/components/social-rail"

export default function Home() {
    return (
        <>
            <SiteNav />
            <main id="main">
                <Hero />
                <About />
                <Experience />
                <EarlyAccess />
                <Projects />
                <Achievements />
                <Skills />
                <Contact />
            </main>
            <Footer />
            <SocialRail />
        </>
    )
}
