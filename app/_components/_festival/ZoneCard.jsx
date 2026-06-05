import Image from "next/image";
const BG = "#0a0e1a";

const ZoneCard = ({ zone, index }) => {
  const isImageLeft = index % 2 === 0;
  const { label, title, description, footnote, activities, accent, image } =
    zone;

  const half = Math.ceil(activities.length / 2);
  const leftActivities = activities.slice(0, half);
  const rightActivities = activities.slice(half);

  const textContent = (
    <div className="flex flex-col justify-center px-10 py-12 lg:px-16 lg:py-16 flex-1">
      {/* Label */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="block w-8 h-[2px]"
          style={{ backgroundColor: accent }}
        />
        <span
          className="text-xs font-semibold tracking-[0.2em] uppercase"
          style={{ color: accent }}
        >
          {label}
        </span>
      </div>

      {/* Title */}
      <h2
        className="text-4xl lg:text-5xl font-black uppercase leading-none mb-5 text-white"
        style={{ fontFamily: "'Anton', sans-serif" }}
      >
        {title}
      </h2>

      {/* Description */}
      <p className="text-sm leading-relaxed mb-7 max-w-lg text-white/80">
        {description}
      </p>

      {/* Activities — two columns */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-7">
        <ul className="flex flex-col gap-2">
          {leftActivities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-white/80"
            >
              <span
                className="mt-[2px] text-xs shrink-0"
                style={{ color: accent }}
              >
                ◆
              </span>
              {item}
            </li>
          ))}
        </ul>
        <ul className="flex flex-col gap-2">
          {rightActivities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-white/80"
            >
              <span
                className="mt-[2px] text-xs shrink-0"
                style={{ color: accent }}
              >
                ◆
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="pl-4 border-l-2" style={{ borderColor: accent }}>
        <p className="text-xs text-white/40">{footnote}</p>
      </div>
    </div>
  );

  const imageContent = (
    <div className="relative w-full lg:w-[45%] shrink-0 min-h-[320px] lg:min-h-0 overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover object-center"
        sizes="(max-width: 1024px) 100vw, 45vw"
      />
      {/* Fade on the inner edge toward the text */}
      <div
        className="absolute inset-y-0 pointer-events-none w-32"
        style={{
          [isImageLeft ? "right" : "left"]: 0,
          background: `linear-gradient(to ${isImageLeft ? "left" : "right"}, ${BG}, transparent)`,
        }}
      />
    </div>
  );

  return (
    <div
      className={`flex ${isImageLeft ? "flex-row" : "flex-row-reverse"} w-full min-h-[520px] bg-[#0a0e1a]`}
    >
      {imageContent}
      {textContent}
    </div>
  );
};

export default ZoneCard;
