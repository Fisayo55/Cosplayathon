import Image from "next/image";
import charactersImage from "../../_assests/about/groupabout2.png";

const stats = [
  { label: "2 DAYS" },
  { label: "OCT 30 – NOV 1, 2026" },
  { label: "NTC SAN DIEGO, CA" },
  { label: "DOORS AT NOON" },
  { label: "15K AT SUNRISE" },
];

const WhenAndWhere = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[600px] sm:min-h-[680px] md:min-h-[750px]">
      <div className="relative z-10 flex flex-col items-center justify-start pt-6 sm:pt-10 px-4 sm:px-8 md:px-12 pb-[300px] sm:pb-[380px] md:pb-[460px] min-h-[600px] sm:min-h-[680px] md:min-h-[750px]">
        {/* Stats bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-10">
          {stats.map((stat, idx) => (
            <span
              key={idx}
              className="border border-white/40 rounded-full px-5 sm:px-6 py-2 sm:py-2.5 text-white text-[8px] md:text-[10px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap font-poppins bg-white/5"
            >
              {stat.label}
            </span>
          ))}
        </div>

        {/* Heading */}
        <h2 className="font-[family-name:var(--font-league-gothic)] text-[52px] sm:text-[72px] md:text-[70px] lg:text-[90px] leading-none text-white uppercase tracking-tight text-center m-0 font-medium">
          WHEN &amp; WHERE
        </h2>

        {/* Body text */}
        <p className="font-poppins text-white/85 text-[11px] sm:text-[13px] md:text-[14px] leading-relaxed text-center max-w-[600px] sm:max-w-[750px] md:max-w-[900px] mt-4 sm:mt-6">
          Three days. October 30–November 1, 2026. NTC San Diego, California.
          The festival opens at noon each day. The 15k race begins before
          sunrise on Day 2 — Halloween morning, October 31. The CosParade takes
          to the streets each morning. And every night, the festival closes with
          energy that extends into the city.
        </p>
      </div>

      {/* Characters image — pinned to bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none">
        <div className="relative w-full max-w-[500px] sm:max-w-[640px] md:max-w-[820px] h-[280px] sm:h-[360px] md:h-[440px]">
          <Image
            src={charactersImage}
            alt="Cosplayathon characters"
            fill
            className="object-contain"
            style={{ objectPosition: "center bottom" }}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default WhenAndWhere;
