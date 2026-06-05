import Image from "next/image";
import hero from "../../_assests/Racehero.jpg";
import Marquee from "../Ui/Marquee";
import { eventItems } from "@/app/_data/data";

const RaceHero = () => {
  const races = ["Soul Wars 5K", "Deathspeed's Mile", "Odyssey 13K"];

  return (
    <>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-20 text-center sm:py-24 lg:py-32">
        {/* Background Image */}
        <Image
          src={hero}
          alt="Race Hero Background"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Soft Glow */}
        <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-purple-500/20 blur-3xl" />

        {/* Content */}
        <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center">
          {/* Event Badge */}
          <p className="mb-6 rounded-full border border-white/45 bg-white/10 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md sm:text-xs">
            October 31, 2026 · NTC San Diego
          </p>

          {/* Main Heading */}
          <h1 className="flex flex-col leading-none tracking-tight">
            <span className="text-[clamp(4rem,14vw,9rem)] font-[family-name:var(--font-league-gothic)] text-white">
              FANDOM
            </span>

            <span className="text-[clamp(4rem,14vw,9rem)] font-[family-name:var(--font-league-gothic)] text-purple-400">
              RACE
            </span>

            <span className="text-[clamp(4rem,14vw,9rem)] font-[family-name:var(--font-league-gothic)] text-white">
              SERIES
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-5 max-w-2xl text-xs font-semibold uppercase tracking-[0.28em] text-white/80 sm:text-sm">
            Three Races. One Story. The Soulverse Awaits.
          </p>

          {/* Race Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {races.map((race) => (
              <span
                key={race}
                className="rounded-full border border-white/45 bg-white/10 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:text-xs"
              >
                {race}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full border border-white/60 bg-white px-8 py-3 text-xs font-bold uppercase tracking-[0.15em] text-purple-600 transition-all duration-300 hover:scale-105 hover:bg-neutral-200">
              Explore the Races
            </button>

            <button className="rounded-full border border-white/60 bg-white/10 px-8 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20">
              Conquest Info
            </button>
          </div>
        </div>
      </section>
      <Marquee items={eventItems} speed={30} variant="purple" />
    </>
  );
};

export default RaceHero;
