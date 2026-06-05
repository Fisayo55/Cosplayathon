import { stats } from "@/app/_data/festivaldata";

const FestivalGlance = () => {
  return (
    <section className="w-full bg-black/40 px-16 py-14">
      <div className="flex items-start gap-16 max-w-7xl mx-auto">
        <div className="flex-shrink-0 w-[280px]">
          <p className="text-[#683A8E] text-[11px] font-medium uppercase tracking-[0.2em] mb-3">
            Overview
          </p>
          <h2 className="font-[family-name:var(--font-league-gothic)] text-[72px] font-bold text-white uppercase leading-[0.9] tracking-wide mb-4">
            The Festival
            <br />
            At A Glance
          </h2>
          <div className="w-10 h-[3px] bg-[#683A8E]" />
        </div>
        <div className="flex flex-col justify-between flex-1 gap-10 pt-8">
          <p className="text-white/60 text-sm leading-relaxed max-w-[480px] text-justify">
            Cosplayathon is built across four main fandom realms, a Haunted
            Zone, a Family Zone, a Neo Soul Bar, and a Main Stage that ties it
            all together. Every space runs its own programming continuously
            throughout the day. This is not a walkthrough. This is a world.
          </p>
          <div className="flex items-stretch">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-stretch">
                <div
                  className={`flex flex-col gap-1 ${index === 0 ? "pr-6" : "px-6"}`}
                >
                  <span className="font-[family-name:var(--font-league-gothic)] text-[42px] text-white text-center leading-none uppercase">
                    {stat.value}
                  </span>
                  <span className="text-[#683A8E] text-[9px] uppercase tracking-[0.15em]">
                    {stat.label}
                  </span>
                </div>
                {index < stats.length - 1 && (
                  <div className="w-px bg-white/20 self-stretch" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FestivalGlance;
