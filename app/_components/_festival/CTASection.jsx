const CTASection = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center text-center py-24 px-6">
      <h2 className=" font-[family-name:var(--font-league-gothic)]  tracking-wider text-5xl lg:text-7xl font-black uppercase text-white leading-none mb-5">
        Ready To Step Into <br /> Your Realm?
      </h2>

      <p className="text-sm text-white/60 leading-relaxed mb-8">
        Four realms. Four zones. Three days. One festival. <br />
        NTC San Diego · October 30–November 1, 2026.
      </p>

      <button className="px-8 py-3 rounded-full bg-white text-[#683A8E] text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-200">
        Get Your Tickets
      </button>
    </section>
  );
};

export default CTASection;
