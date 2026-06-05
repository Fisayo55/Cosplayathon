import Image from "next/image";

const Card = ({ image, description, button, purple }) => {
  return (
    <div
      className={`${
        purple
          ? "bg-[linear-gradient(156.8deg,rgba(30,30,30,0.8)_16.77%,rgba(151,71,255,0.8)_89.39%)]"
          : "bg-[linear-gradient(157.21deg,rgba(30,30,30,0.8)_33.79%,rgba(153,153,153,0.8)_110.24%)]"
      } relative w-full max-w-4xl rounded-2xl overflow-hidden border border-amber-500 px-4 sm:px-2 md:px-10 py-8 sm:py-10`}
    >
      {/* Logo */}
      <div className=" flex justify-center mb-6 sm:mb-8">
        <div className="flex-shrink-0">
          <Image
            src={image}
            alt="event logo"
            width={220}
            height={80}
            className="object-contain w-[140px] sm:w-[180px] md:w-[220px] h-auto"
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-white text-center font-semibold leading-snug mb-8 sm:mb-10 text-[clamp(1rem,2.8vw,1.5rem)]">
        {description}
      </p>

      {/* CTA Button */}
      <div className="flex justify-center">
        <button className="w-fit font-[family-name:var(--font-league-gothic)] uppercase font-medium tracking-[0.05em] text-black bg-white rounded-xl px-4 sm:px-8 lg:px-13 py-2 sm:py-3 hover:bg-white/90 transition-colors text-[clamp(1.2rem,2.1vw,1.4rem)]">
          {button}
        </button>
      </div>
    </div>
  );
};

export default Card;
