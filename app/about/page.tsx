import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { WhoIAmSection } from "@/components/who-i-am-section";
import { DevelopmentJourneySection } from "@/components/development-journey-section";
import { BeyondDevelopmentSection } from "@/components/beyond-development-section";
import { FaqSection } from "@/components/faq-section";
import { FinalInvitationSection } from "@/components/final-invitation-section";
import { ResumeDownloadWidget } from "@/components/resume-download-widget";
import { Footer } from "@/components/footer/Footer";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <Navbar stage="ready" />
      <ResumeDownloadWidget visible />
      <HeroSection stage="ready" />
      <WhoIAmSection />
      <DevelopmentJourneySection />
      <BeyondDevelopmentSection />
      <FaqSection />
      <FinalInvitationSection />
      <Footer />
    </div>
  );
}
