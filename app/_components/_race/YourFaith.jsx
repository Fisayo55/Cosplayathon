"use client";

import Image from "next/image";

import soulCollectorCard from "../../_assests/race/box1.png";
import survivorCard from "../../_assests/race/box2.png";
import cursedCard from "../../_assests/race/box3.png";

const cards = [
  {
    id: 1,
    image: soulCollectorCard,
    alt: "Soul Collector card",
  },
  {
    id: 2,
    image: survivorCard,
    alt: "Survivor card",
  },
  {
    id: 3,
    image: cursedCard,
    alt: "Cursed card",
  },
];

const FinishTiers = () => {
  return (
    <section className="w-full px-4 sm:px-2 lg:px-10 py-12 mt-[50%]">
      {/* HEADER */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <p className="uppercase tracking-[0.2em] text-white font-semibold text-[0.7rem]">
            Deathspeed's Mile · Finish Tiers
          </p>

          <div className="flex-1 h-px bg-white" />
        </div>

        <h2
          className="font-[family-name:var(--font-league-gothic)] uppercase leading-none text-white"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
        >
          Your run writes <span className="text-[#FFB800]">your fate.</span>
        </h2>
      </div>

      {/* IMAGE CARDS */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-1">
        {cards.map((card) => (
          <div key={card.id} className="w-1/2 sm:w-[48%] lg:w-[31%]">
            <Image
              src={card.image}
              alt={card.alt}
              className="w-full h-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FinishTiers;
