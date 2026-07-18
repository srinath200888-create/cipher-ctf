import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { ChallengeCategories } from "@/components/landing/challenge-categories";
import { EventDetails } from "@/components/landing/event-details";
import { Timeline } from "@/components/landing/timeline";
import { Rules } from "@/components/landing/rules";
import { FAQSection } from "@/components/landing/faq";
import { Contact } from "@/components/landing/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ChallengeCategories />
      <EventDetails />
      <Timeline />
      <Rules />
      <FAQSection />
      <Contact />
    </>
  );
}
