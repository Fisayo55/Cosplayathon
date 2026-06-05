import Image from "next/image";
import { threeDaysData } from "@/app/_data/homedata";

const DayCircle = ({
  id,
  label,
  tagline,
  subtitle,
  description,
  accentColor,
  orbColor,
  image,
  imageAlt,
  imageSide,
}) => {
  const isFirst = id === 1;
  const isSecond = id === 2;
  const isThird = id === 3;

  return (
    <div className="flex items-center justify-center px-8 py-12">
      <div className="relative flex items-center justify-center">
        {/* Character Image */}
        <div
          className={`absolute 
            ${isFirst ? "-top-[240px]" : ""}
            ${isSecond ? "-top-[220px]" : ""}
            ${isThird ? "-top-[280px]" : ""}
            ${imageSide === "left" ? "-left-[60px]" : "-right-[60px]"}
            ${isFirst ? "scale-75" : ""}
            ${isSecond ? "scale-65" : ""}
            ${isThird ? "scale-110" : ""}
          `}
        >
          <Image
            src={image}
            alt={imageAlt}
            width={440}
            height={1200}
            className="object-contain"
          />
        </div>

        {/* Orb */}
        <div
          className="rounded-full z-40"
          style={{ boxShadow: `0 0 90px 12px ${orbColor}` }}
        >
          <div className="rounded-full bg-white w-[400px] h-[400px] flex flex-col items-center justify-center text-center px-10 gap-2">
            {/* ◆ —— DAY X —— ◆ */}
            <div className="flex items-center gap-2">
              <span
                className="block w-6 h-px"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="block w-1.5 h-1.5 rotate-45"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="font-bold tracking-[0.2em] text-xs uppercase"
                style={{
                  color: accentColor,
                  fontFamily:
                    "var(--font-barlow, 'Barlow Condensed', sans-serif)",
                }}
              >
                {label}
              </span>
              <span
                className="block w-1.5 h-1.5 rotate-45"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="block w-6 h-px"
                style={{ backgroundColor: accentColor }}
              />
            </div>

            {/* Tagline */}
            <h2
              className="uppercase leading-none text-[52px] font-black"
              style={{
                color: accentColor,
                fontFamily:
                  "var(--font-league-gothic, 'League Gothic', sans-serif)",
              }}
            >
              {tagline}
            </h2>

            {/* Subtitle */}
            <h3 className="italic text-gray-900 text-lg font-normal leading-snug">
              {subtitle}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-[13px] leading-relaxed mt-1">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ThreeDaysSection = () => {
  return (
    <section className="pt-24 pb-8 flex flex-col items-center gap-8">
      {threeDaysData.map((day) => (
        <DayCircle
          key={day.id}
          id={day.id}
          label={day.label}
          tagline={day.tagline}
          subtitle={day.subtitle}
          description={day.description}
          accentColor={day.accentColor}
          orbColor={day.orbColor}
          image={day.image}
          imageAlt={day.imageAlt}
          imageSide={day.imageSide}
        />
      ))}
    </section>
  );
};

export default ThreeDaysSection;
