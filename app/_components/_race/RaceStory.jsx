"use client";

import Image from "next/image";
// import deathspeedCharacter from "../../_assests/race/DeathSpeed.png";
import ButtonType1 from "../Reusable/ButtonType1";

const RaceStory = () => {
  return (
    <div className="relative overflow-hidden">
      {/* ── Section 1: Title + Buttons ── */}
      <section className="w-full flex flex-col items-center justify-center py-6 px-4 sm:py-8 md:py-10">
        <h2 className="text-white text-center font-[family-name:var(--font-league-gothic)] uppercase leading-none mb-6 sm:mb-8 text-[clamp(1.25rem,4vw,4rem)]">
          Three Races. One Story. The Soulverse Awaits
        </h2>

        <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 w-full">
            <ButtonType1>Soul Wars 5K</ButtonType1>
            <ButtonType1>DeathSpeed's Mile</ButtonType1>
          </div>
          <ButtonType1>Odyssey 13K</ButtonType1>
        </div>
      </section>

      {/* ── Section 2: Character Image ── */}
      {/* <section className="flex justify-center items-center">
        <Image
          src={deathspeedCharacter}
          alt=""
          height={400}
          width={400}
          className="w-[180px] h-auto sm:w-[260px] md:w-[340px] lg:w-[400px]"
        />
      </section> */}
    </div>
  );
};

export default RaceStory;
