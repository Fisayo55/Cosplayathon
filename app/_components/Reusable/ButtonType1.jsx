const ButtonType1 = ({ children }) => {
  return (
    <button className="rounded-2xl border border-white bg-black backdrop-blur-md px-6 py-3 text-white font-[family-name:var(--font-league-gothic)] uppercase hover:bg-white/10 transition-all duration-300 text-[clamp(1rem,3vw,1.875rem)]">
      {children}
    </button>
  );
};

export default ButtonType1;
