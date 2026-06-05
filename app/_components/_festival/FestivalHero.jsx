import aboutHero from "../../_assests/about-hero.jpg";
import Hero from "../Ui/Hero";

const FestivalHero = () => {
  return (
    <Hero
      src={aboutHero}
      title="The Festival"
      badges={["Comic Book", "Anime & Tunes", "Gaming", "Movie"]}
    />
  );
};

export default FestivalHero;
