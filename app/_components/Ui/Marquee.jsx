const Marquee = ({ items, speed = 30, variant = "black" }) => {
  return (
    <div
      className={`${
        variant === "purple"
          ? "bg-white text-[#683A8E]"
          : "bg-black text-[#683A8E]"
      } border-b border-[#683A8E] py-3 overflow-hidden whitespace-nowrap font-poppins`}
    >
      <div
        className="flex gap-8"
        style={{
          width: "max-content",
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest"
          >
            {item}
            <span className="w-1.5 h-1.5 bg-[#683A8E] rotate-45 inline-block" />
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Marquee;
