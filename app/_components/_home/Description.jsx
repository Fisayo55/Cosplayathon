const Description = () => {
  return (
    <div className="bg-[#000000] text-white flex gap-7 px-16 py-16">
      <div className="w-2/5">
        <h2 className="text-[50px] leading-tight tracking-wider font-medium uppercase font-[family-name:var(--font-league-gothic)]">
          San Diego. October, <br />{" "}
          <span className="text-[#AF6EF0]"> Nothing Like This</span> <br /> Has
          Ever Existed.
        </h2>
      </div>
      <div className="w-3/5 text-justify flex flex-col justify-around gap-8">
        <p className="text-gray-300 leading-relaxed">
          Cosplayathon is a three-day transformational fandom festival built at
          the intersection of the stories you love and the life youre living.
          This is not a convention. This is not just a race. This is a full-on
          festival experience — four immersive realms, a Haunted Zone, a 15K
          race on Halloween, a Family Zone, a Neo Soul Bar, and the kind of
          energy that turns a weekend into a memory you carry for years.
        </p>
        <h4 className="text-3xl font-bold text-[#683A8E] font-[family-name:var(--font-league-gothic)]">
          Three days. One journey. Hero, villain, and everything in between.
        </h4>
      </div>
    </div>
  );
};

export default Description;
