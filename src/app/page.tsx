import { Hero } from "@/components/sections/Hero";
import { WorkSection } from "@/components/sections/WorkSection";
import { AppsSection } from "@/components/sections/AppsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { LibrarySection } from "@/components/sections/LibrarySection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 600;

export default function Home() {
    return (
        <main>
            <Hero />
            <WorkSection />
            <AppsSection />
            <AboutSection />
            <LibrarySection />
            <CommunitySection />
            <ContactSection />
        </main>
    );
}
