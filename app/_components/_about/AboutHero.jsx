import aboutHero from "../../_assests/about-hero.jpg";
import Hero from "../Ui/Hero";

const AboutHero = () => {
  return (
    <Hero src={aboutHero} title="The Vision" badges={["About Cosplayathon"]} />
  );
};

export default AboutHero;
