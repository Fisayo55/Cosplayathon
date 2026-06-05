// "use client";
// import Founder from "../_components/_about/Founder";
// import OurStory from "../_components/_about/OurStory";
// import WhatMakesADifference from "../_components/_about/WhatMakesADifference";
// import AboutHero from "../_components/_about/AboutHero";
// import WhenAndWhere from "../_components/_about/WhereAndWhen";
// import ReadyToBePartOfTheStory from "../_components/_about/ReadyToBePartOfTheStory";

// const about = () => {
//   return (
//     <div className="min-h-screen w-full overflow--hidden">
//       <AboutHero />
//       <OurStory />
//       <WhatMakesADifference />
//       <Founder />
//       <WhenAndWhere />
//       <ReadyToBePartOfTheStory />
//     </div>
//   );
// };

// export default about;

import Founder from "../_components/_about/Founder";
import OurStory from "../_components/_about/OurStory";
import WhatMakesADifference from "../_components/_about/WhatMakesADifference";
import AboutHero from "../_components/_about/AboutHero";
import WhenAndWhere from "../_components/_about/WhereAndWhen";
import ReadyToBePartOfTheStory from "../_components/_about/ReadyToBePartOfTheStory";
import AboutAnimation from "../_animation/AboutAnimation";

const about = () => {
  return (
    <div className="min-h-screen w-full">
      <AboutAnimation direction="left">
        <AboutHero />
      </AboutAnimation>
      <AboutAnimation direction="right">
        <OurStory />
      </AboutAnimation>
      <AboutAnimation direction="left">
        <WhatMakesADifference />
      </AboutAnimation>
      <AboutAnimation direction="right">
        <Founder />
      </AboutAnimation>
      <AboutAnimation direction="left">
        <WhenAndWhere />
      </AboutAnimation>
      <AboutAnimation direction="right">
        <ReadyToBePartOfTheStory />
      </AboutAnimation>
    </div>
  );
};

export default about;
