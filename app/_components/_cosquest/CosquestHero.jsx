import Hero from "../Ui/Hero";
import aboutHero from "../../_assests/about-hero.jpg";
import logo from "../../_assests/race/logofandom.png";

const CosquestHero = () => {
  return (
    <Hero
      src={aboutHero}
      titleImage={logo}
      subtitle="The Soul Awakening Scavenger Hunt"
      badges={["Festival-Wide · All Three Days"]}
    />
  );
};

export default CosquestHero;
