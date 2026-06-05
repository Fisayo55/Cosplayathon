import ZoneCard from "./ZoneCard";
import { zones } from "@/app/_data/festivaldata";

const ZoneSection = () => {
  return (
    <section className="w-full">
      <div className="w-full flex flex-col items-center justify-center text-center py-20 px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60 mb-3">
          Festival Zones
        </p>
        <h2
          className="text-6xl lg:text-7xl font-black uppercase text-white leading-none mb-5"
          style={{ fontFamily: "'Anton', sans-serif" }}
        >
          Beyond The Realms
        </h2>
        <p className="text-sm text-white/60 max-w-md leading-relaxed">
          Four additional worlds live inside Cosplayathon — each fully
          programmed, fully staffed, and built for a specific experience.
        </p>
      </div>
      <div className="px-8 md:px-16 lg:px-24">
        {zones.map((zone, index) => (
          <ZoneCard key={zone.id} zone={zone} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ZoneSection;
