const ArcContainer = ({ date, title, subtitle, description, dateColor }) => {
  return (
    <div className="flex-1 bg-white m-4 flex flex-col h-[420px] justify-around items-center px-6 py-8 rounded-2xl gap-4">
      <div className={`${dateColor} text-white px-4 py-2 font-medium w-fit`}>
        {date}
      </div>
      <h1 className="font-medium tracking-wide text-[40px] text-center font-[family-name:var(--font-league-gothic)]">
        {title}
      </h1>
      <h3 className="text-xl text-center">{subtitle}</h3>
      <p className="text-sm text-center leading-relaxed">{description}</p>
    </div>
  );
};

export default ArcContainer;
