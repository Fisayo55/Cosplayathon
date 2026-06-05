import Button from "../Ui/Button";

const GetStarted = () => {
  return (
    <div className="text-white flex flex-col justify-around h-[420px] items-center w-[800px] mx-auto py-12 gap-6">
      <h1 className="text-center text-[70px] uppercase tracking-wide leading-tight font-medium font-[family-name:var(--font-league-gothic)]">
        San Diego, your October
        <br /> <span className="text-[#AF6EF0]">just got legendary.</span>
      </h1>
      <p className="text-sm text-center text-gray-300 leading-relaxed">
        Three days. Four realms. One race. A haunted zone. A family zone. A bar
        that plays nothing but Neo Soul. And the kind of cosplay energy that
        turns an October weekend into the story you tell for the rest of your
        life.
      </p>
      <div className="flex gap-4 mt-2">
        <Button />
        <button className="text-white border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
          Register for 15k
        </button>
        <button className="text-white border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
          Join Our discord
        </button>
      </div>
    </div>
  );
};

export default GetStarted;
