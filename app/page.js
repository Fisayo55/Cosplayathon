// import Description from "./_components/_home/Description";
// import GetStarted from "./_components/_home/GetStarted";
// import Heroslider from "./_components/_home/Heroslider";
// import ThreeDayArc from "./_components/_home/ThreeDayArc";
// import Marquee from "./_components/Ui/Marquee";
// import RealmCard from "./_components/_home/RealmCard";
// import WhyCards from "./_components/_home/WhyCards";
// import { eventItems } from "@/data/data";

// import DressUp from "./_components/_race/DressUp";
// import FandomMerchStore from "./_components/_race/FandomMerchStore";
// import FandomRaceBanner from "./_components/_race/FandomRaceBanner";
// import GetYourTickets from "./_components/_race/GetYourTicket";
// import RaceHero from "./_components/_race/RaceHero";
// import RaceStory from "./_components/_race/RaceStory";
// import RealmCard from "./_components/_race/RealmCard";
// import RunScanAwaken from "./_components/_race/RunScanAwaken";
// import SoulWars from "./_components/_race/SoulWar";
// import UpcomingEvent from "./_components/_race/UpcomingEvent";
// import FinishTiers from "./_components/_race/YourFaith";

// const page = () => {
//   return (
//     <div>
//       <RaceHero />
//       <RaceStory />
//       <RunScanAwaken />
//       <SoulWars />
//       <DressUp />
//       <GetYourTickets />
//       <FandomMerchStore />
//       <UpcomingEvent />
//     </div>
//   );
// };

// export default page;

{
  /* <FinishTiers /> */
}
{
  /* <RealmCard /> */
}
{
  /* <FandomRaceBanner /> */
}

import RaceAnimation from "./_animation/RaceAnimation";
import DressUp from "./_components/_race/DressUp";
import FandomMerchStore from "./_components/_race/FandomMerchStore";
import GetYourTickets from "./_components/_race/GetYourTicket";
import RaceHero from "./_components/_race/RaceHero";
import RaceStory from "./_components/_race/RaceStory";
import RunScanAwaken from "./_components/_race/RunScanAwaken";
import SoulWars from "./_components/_race/SoulWar";
import UpcomingEvent from "./_components/_race/UpcomingEvent";

const page = () => {
  return (
    <div>
      <RaceAnimation direction="left">
        <RaceHero />
      </RaceAnimation>
      <RaceAnimation direction="right">
        <RaceStory />
      </RaceAnimation>
      <RaceAnimation direction="left">
        <RunScanAwaken />
      </RaceAnimation>
      <RaceAnimation direction="right">
        <SoulWars />
      </RaceAnimation>
      <RaceAnimation direction="left">
        <DressUp />
      </RaceAnimation>
      <RaceAnimation direction="right">
        <GetYourTickets />
      </RaceAnimation>
      <RaceAnimation direction="left">
        <FandomMerchStore />
      </RaceAnimation>
      <RaceAnimation direction="right">
        <UpcomingEvent />
      </RaceAnimation>
    </div>
  );
};

export default page;
