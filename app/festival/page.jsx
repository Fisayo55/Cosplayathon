import CTASection from "../_components/_festival/CTASection";
import FestivalGlance from "../_components/_festival/FestivalGlance";
import FestivalHero from "../_components/_festival/FestivalHero";
import RealmSection from "../_components/_festival/RealmSection";
import ZoneSection from "../_components/_festival/ZoneSection";
import Marquee from "../_components/Ui/Marquee";
import { eventItems } from "@/app/_data/data";

const festival = () => {
  return (
    <div>
      <FestivalHero />
      <FestivalGlance />
      <RealmSection />
      <ZoneSection />
      <Marquee items={eventItems} speed={30} />
      <CTASection />
    </div>
  );
};

export default festival;
