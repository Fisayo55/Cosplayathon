const ButtonType2 = ({ children }) => {
  return (
    <button className="w-fit max-w-[320px] sm:max-w-[420px] font-[family-name:var(--font-league-gothic)] font-bold uppercase font-bold text-[clamp(1rem,2vw,1.4rem)] tracking-[0.1em] text-[#AF6EF0] bg-white rounded-full px-6 sm:px-10 lg:px-13 py-2 sm:py-3 hover:bg-white/90 transition-colors">
      {children}
    </button>
  );
};

export default ButtonType2;
