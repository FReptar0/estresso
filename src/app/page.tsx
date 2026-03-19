import { HeroSection } from "@/components/home/HeroSection";
import { StorySection } from "@/components/home/StorySection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { LocationSection } from "@/components/home/LocationSection";
import { WaitlistCTA } from "@/components/home/WaitlistCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <PhilosophySection />
      <LocationSection />
      <WaitlistCTA />
    </>
  );
}
