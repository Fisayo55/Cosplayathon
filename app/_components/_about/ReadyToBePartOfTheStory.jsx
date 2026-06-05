import Image from "next/image";
import charactersImage from "../../_assests/about/groupabout3.png";
import button from "../../_assests/Navbutton.png";

const ReadyToBePartOfTheStory = () => {
  return (
    <section className="relative w-full overflow-visible min-h-[420px] sm:min-h-[520px] md:min-h-[600px]">
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start pt-8 sm:pt-12 md:pt-16 px-4 pb-[180px] sm:pb-[220px] md:pb-[260px]">
        {/* Divider with diamond */}
        <div className="flex items-center gap-3 mt-6 sm:mt-8 mb-4 sm:mb-6">
          <div className="w-16 sm:w-24 h-px bg-[#AF6EF0]" />
          <span className="text-[#AF6EF0] text-[12px] flex-shrink-0">♦</span>
          <div className="w-16 sm:w-24 h-px bg-[#AF6EF0]" />
        </div>

        <h2 className="font-[family-name:var(--font-league-gothic)] text-[50px] sm:text-[65px] md:text-[70px] lg:text-[90px] leading-none text-white uppercase tracking-tight text-center m-0 font-medium">
          READY TO BE PART
          <br />
          <span className="text-[#AF6EF0]">OF THE STORY?</span>
        </h2>

        {/* CTA Button */}
        <div className="w-full flex justify-center mt-5">
          <Image
            src={button}
            alt="Navigation button"
            width={160}
            height={70}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Characters — 90% width, no clipping */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[90vw] pointer-events-none z-20 bottom-[-30px] sm:bottom-[-30px] md:bottom-[-60px] xl:bottom-[-90px]">
        <Image
          src={charactersImage}
          alt="Cosplayathon characters"
          width={1920}
          height={600}
          className="w-full h-auto"
          priority
        />
      </div>
    </section>
  );
};

export default ReadyToBePartOfTheStory;
