import ourstory from "../../_assests/about/ourstory.png";
import Image from "next/image";

const OurStory = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[600px] sm:min-h-[650px] md:min-h-[700px] lg:min-h-[800px]">
      <Image
        src={ourstory}
        alt="Cosplayathon characters"
        fill
        className="object-contain"
        style={{ objectPosition: "center top" }}
        priority
      />

      <div
        className="absolute bottom-0 left-0 right-0 z-10 px-4 pt-8 pb-6 sm:px-8 sm:pt-10 sm:pb-8 md:px-12 lg:px-24"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 20%, rgba(0,0,0,0.7) 90%, transparent 100%)",
        }}
      >
        <div className="flex items-center justify-center gap-2 mb-3 sm:gap-4 sm:mb-7">
          <span className="block w-5 sm:w-10 h-px bg-[#8B5CF6]" />
          <span className="text-[10px] sm:text-[12px] md:text-[15px] font-bold tracking-[0.25em] sm:tracking-[0.35em] text-[#9D6FE8] uppercase whitespace-nowrap">
            Our Story
          </span>
          <span className="block w-5 sm:w-10 h-px bg-[#8B5CF6]" />
        </div>

        <blockquote className="border-l-[2px] sm:border-l-[3px] border-[#8B5CF6] pl-3 sm:pl-5 mb-3 sm:mb-6">
          <p className="text-white text-[10px] font-poppins sm:text-[13px] md:text-[14px] leading-relaxed">
            Every person walking into Cosplayathon carries a story. A struggle
            they&apos;ve fought through. A character they&apos;ve loved. A
            version of themselves they&apos;re still becoming. Mark Christopher
            Jones, CEO of DJMC Events, built Cosplayathon on the belief that
            fandom is not escapism — it&apos;s a mirror. The stories we love
            reflect the journeys we&apos;re living.
          </p>
        </blockquote>

        <p className="text-white font-poppins text-[10px] sm:text-[13px] md:text-[14px] leading-relaxed">
          Cosplayathon is not another cosplay convention with vendor tables and
          costume contests. It is a transformational festival — structured
          around a three-day narrative arc that takes every attendee from
          villain to hero to evolution. Every realm, every panel, every Versus
          battle, every race mile is designed to do one thing: connect the
          fictional worlds you love to the real life you&apos;re building.
        </p>
      </div>
    </section>
  );
};

export default OurStory;
