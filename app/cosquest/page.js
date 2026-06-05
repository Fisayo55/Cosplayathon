// import Cosquest from "../_components/_cosquest/Cosquest";
// import CosquestHero from "../_components/_cosquest/CosquestHero";
// import ScavengerHunt from "../_components/_cosquest/ScavengerHunt";

// const page = () => {
//   return (
//     <div>
//       <CosquestHero />
//       <ScavengerHunt />
//       <Cosquest />
//     </div>
//   );
// };

// export default page;

import CosquestAnimation from "../_animation/CosquestAnimation";
import Cosquest from "../_components/_cosquest/Cosquest";
import CosquestHero from "../_components/_cosquest/CosquestHero";
import CosquestTreasure from "../_components/_cosquest/CosquestTreasure";
import ScavengerHunt from "../_components/_cosquest/ScavengerHunt";

const page = () => {
  return (
    <div>
      <CosquestAnimation direction="left">
        <CosquestHero />
      </CosquestAnimation>
      <CosquestAnimation direction="right">
        <ScavengerHunt />
      </CosquestAnimation>
      <CosquestAnimation direction="left">
        <Cosquest />
      </CosquestAnimation>
      <CosquestTreasure />
    </div>
  );
};

export default page;
