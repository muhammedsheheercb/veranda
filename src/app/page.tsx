import { ActsSection } from "@/components/home/acts-section";
import { ConceptSection } from "@/components/home/concept-section";
import { DishesSection } from "@/components/home/dishes-section";
import { EveningSection } from "@/components/home/evening-section";
import { Hero } from "@/components/home/hero";
import { MarqueeSection } from "@/components/home/marquee-section";
import { RoomSection } from "@/components/home/room-section";
import { ShoreSection } from "@/components/home/shore-section";
import { StatementSection } from "@/components/home/statement-section";
import { TasteSection } from "@/components/home/taste-section";
import { VisitSection } from "@/components/home/visit-section";
import { ArriveAtHash } from "@/components/motion/arrive-at-hash";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <RoomSection />
      <ActsSection />
      <ConceptSection />
      <ShoreSection />
      <DishesSection />
      <MarqueeSection />
      <div className="slide-over">
        <StatementSection />
        <TasteSection />
      </div>
      <EveningSection />
      <VisitSection />
      <ArriveAtHash />
    </main>
  );
}
