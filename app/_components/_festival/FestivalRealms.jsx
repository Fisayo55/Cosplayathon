import Image from "next/image";
import { realms } from "@/data/realms";

const RealmCard = ({ realm, reverse }) => {
  return (
    <div
      className={`flex ${reverse ? "flex-row-reverse" : "flex-row"} w-full min-h-[520px]`}
    >
      {/* Image Column */}
      <div className="relative w-1/2 overflow-hidden">
        <Image
          src={realm.image}
          alt={realm.name}
          fill
          className="object-cover object-center"
        />
        {/* Edge blur where image meets content */}
        <div
          className={`absolute inset-y-0 ${reverse ? "left-0" : "right-0"} w-2/3`}
          style={{
            background: reverse
              ? "linear-gradient(to right, #0c0a14 0%, #0c0a1480 40%, transparent 100%)"
              : "linear-gradient(to left, #0c0a14 0%, #0c0a1480 40%, transparent 100%)",
          }}
        />
      </div>

      {/* Content Column */}
      <div className="w-1/2 bg-[#0c0a14] flex flex-col justify-center gap-5 px-14 py-14">
        {/* Realm Label */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-[2px]"
            style={{ backgroundColor: realm.accentColor }}
          />
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: realm.accentColor }}
          >
            {realm.label}
          </span>
        </div>

        {/* Name */}
        <h2 className="font-[family-name:var(--font-league-gothic)] text-[68px] font-bold text-white uppercase leading-[0.9] tracking-wide">
          {realm.name}
        </h2>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed max-w-[500px]">
          {realm.description}
        </p>

        {/* Featured */}
        <div className="flex flex-col gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]">
            Featured
          </span>
          <div className="flex flex-wrap gap-2">
            {realm.featured.map((item, i) => (
              <span
                key={i}
                className="text-white/75 text-[11px] border border-white/20 px-3 py-[5px] rounded-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Attractions */}
        <div className="flex flex-wrap gap-2">
          {realm.attractions.map((item, i) => (
            <span
              key={i}
              className="text-white/50 text-[10px] border border-white/15 px-3 py-[5px] rounded-sm uppercase tracking-wider"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Arc Box */}
        {realm.arc && (
          <div
            className="flex flex-col gap-1.5 border px-4 py-3 rounded-sm max-w-[420px]"
            style={{
              borderColor: `${realm.accentColor}50`,
              backgroundColor: `${realm.accentColor}12`,
            }}
          >
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.15em]"
              style={{ color: realm.accentColor }}
            >
              {realm.arc.label}
            </span>
            <p className="text-white/55 text-[12px] leading-relaxed">
              {realm.arc.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const RealmsSection = () => {
  return (
    <section className="w-full  px-8 md:px-16 lg:px-24">
      {realms.map((realm, index) => (
        <RealmCard key={realm.id} realm={realm} reverse={index % 2 !== 0} />
      ))}
    </section>
  );
};

export default RealmsSection;
