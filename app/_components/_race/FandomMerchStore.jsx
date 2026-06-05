import Image from "next/image";
import sleeves from "../../_assests/race/Sleeve.png";
import ButtonType2 from "../Reusable/ButtonType2";

const FandomMerchStore = () => {
  return (
    <main className="min-h-screen w-full flex flex-col items-center overflow-hidden">
      <div className="w-full max-w-7xl overflow-hidden">
        {/* ── HEADER ───────────────────────────────────── */}
        <div className="px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] sm:text-xs font-poppins font-medium tracking-normal uppercase text-white/75">
              Fandom Merch Store
            </span>
            <span className="inline-block w-10 sm:w-14 h-[2px] bg-white" />
          </div>

          <h1 className="font-[family-name:var(--font-league-gothic)] font-medium leading-none tracking-wide text-white text-[clamp(2.5rem,9vw,6rem)]">
            REP YOUR <span className="text-[#FFC107]">HERO.</span>
          </h1>
        </div>

        {/* ── ORDERING INFO ───────────────────────────── */}
        <div className="px-4 sm:px-6 lg:px-10 mb-4">
          <span className="inline-block px-3 sm:px-4 py-1.5 text-[10px] font-poppins sm:text-sm font-medium tracking-[0.2em] uppercase bg-[#FFC107] text-white rounded-sm">
            Ordering info:
          </span>
        </div>

        {/* ── INTRO COPY ──────────────────────────────── */}
        <div className="px-4 sm:px-6 lg:px-10 mb-6">
          <p className=" font-poppins text-sm sm:text-base text-white/90 leading-relaxed max-w-4xl">
            Rep your side. Carry the story on your skin. Every piece in the CRS
            merch collection is designed around the Cosplayathon Fandom Race
            Series universe — fandom-customized, race-ready, and built to be
            worn beyond the finish line.
          </p>
        </div>

        {/* ── IMAGE ──────────────────────────────────── */}
        <div className="relative w-full px-2 sm:px-4 mb-4">
          <div className="relative w-full h-[260px] sm:h-[420px] md:h-[520px] lg:h-[680px]">
            <Image
              src={sleeves}
              alt="Fandom Arm Sleeves collection"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>

        {/* ── PRODUCT DESCRIPTION ───────────────────── */}
        <div className="px-4 sm:px-6 lg:px-10 pt-2 pb-8">
          <p className="font-poppins text-sm sm:text-base text-white/85 text-center leading-relaxed max-w-4xl mx-auto">
            Full-length compression arm sleeves custom-printed with Soulverse
            artwork — your fandom icons, your faction colors, your race story
            wrapped around you from wrist to shoulder. Moisture-wicking,
            UV-protective, and built for race day and beyond.
          </p>
        </div>

        {/* ── CTA BUTTON ─────────────────────────────── */}
        <div className="flex justify-center px-4 pb-10">
          <ButtonType2>Pre-order Now</ButtonType2>
        </div>

        {/* ── FOOTER NOTE ───────────────────────────── */}
        <div className="px-3 sm:px-6 lg:px-10 pb-10">
          <div className="bg-[#1E1E1E4D] backdrop-blur-sm w-full rounded-2xl overflow-hidden border border-white/15 px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
            <p className="text-white/90 font-poppins text-sm sm:text-base leading-relaxed">
              Merch can be added to your race registration at checkout or
              purchased separately at the Cosplayathon Festival merch booth
              throughout the weekend. Finisher shirts are distributed at the
              finish line and are included with race registration. All other
              items are available while supplies last. Arm Sleeves and Display
              Cases are pre-order only — order by October 1, 2026 to guarantee
              your size and edition.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default FandomMerchStore;
