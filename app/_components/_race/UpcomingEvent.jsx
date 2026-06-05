import gamerton from "../../_assests/race/Gamerton.png";
import festival from "../../_assests/race/festival.png";
import playathon from "../../_assests/cosplayathon-logo.png";
import pad from "../../_assests/race/controller.png";
import superhero from "../../_assests/home/superhero.png";

import Card from "../Reusable/Card";

import Image from "next/image";

const events = [
  {
    id: 1,
    image: playathon,
    description:
      "Three races. One Soulverse. Soul Wars 5K, DeathSpeed's Mile, and the Odyssey 13K — the event you're looking at right now.",
    button: "NOW OPEN FOR REGISTRATION",
    bg: "black",
  },
  {
    id: 2,
    image: gamerton,
    description:
      "The competitive gaming arm of the Cosplayathon brand. Tournaments, exhibitions, and community gaming across the biggest fandom universes.",
    button: "Coming Soon",
    bg: "black",
  },
  {
    id: 3,
    image: festival,
    description:
      "The flagship. Cosplay, panels, gaming, live entertainment, vendors, immersive realms, and the Streets of Legend maze. The full Cosplayathon experience.",
    button: "Coming Soon",
    bg: "purple",
  },
];

const UpcomingEvent = () => {
  return (
    <section className="relative w-full overflow-hidden px-4 sm:px-6 md:px-8 py-10">
      {/* Heading Section */}
      <div className="relative w-full overflow-visible px-2 sm:px-6 md:px-10 py-5 mb-12">
        {/* Eyebrow */}
        <p className="text-white/70 uppercase tracking-[0.25em] font-semibold mb-1 text-[0.7rem]">
          Future
        </p>

        <h2 className="font-[family-name:var(--font-league-gothic)] text-white uppercase leading-none text-[clamp(2rem,5vw,3.5rem)]">
          Upcoming Events
        </h2>
      </div>

      <div className="relative flex flex-col gap-8 sm:gap-10 items-center z-20">
        {events.map((event) => (
          <Card
            key={event.id}
            image={event.image}
            description={event.description}
            button={event.button}
            purple={event.bg === "purple"}
          />
        ))}
      </div>

      {/* Game Controller */}
      <div className="absolute z-50 pointer-events-none right-[1%] top-[40%] w-[clamp(100px,20vw,300px)] sm:right-[3%] sm:top-[56%] md:right-[3%] md:top-[38%] md:w-[150px] lg:right-[16%] lg:top-[38%] lg:w-[180px]">
        <Image
          src={pad}
          alt="Game controller"
          className="w-full h-auto object-contain"
          priority
        />
      </div>

      {/* Superhero */}
      <div className="absolute z-40 pointer-events-none w-[clamp(130px,28vw,380px)] right-[-4%] top-[65%] sm:right-[6%] sm:top-[56%] md:right-[2%] md:top-[63%] md:w-[200px] lg:right-[12%] lg:top-[61%] lg:w-[250px]">
        <Image
          src={superhero}
          alt="superhero"
          className="w-full h-auto object-contain"
          priority
        />
      </div>
    </section>
  );
};

export default UpcomingEvent;
