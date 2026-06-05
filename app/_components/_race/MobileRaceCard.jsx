const raceEvents = [
  {
    header: "Chapter Three · Sunday · Nov 1",
    header: "Chapter One · Saturday · Oct 31",
    title1: "Odyssey 13K",
    title2: "What If",
    distance: "13 KM / 8.07 MI",
    text: "No sides — every runner is on the same mission. Journey through three narrative zones — What Was, What Is, and What If — to collectively free the 13 most powerful Anchor Souls in the Soulevore from DeathSpeed's grip once and for all.",
  },
  {
    header: "Chapter Two · Saturday · Oct 31",
    title1: "Soul Wars",
    title2: "5K",
    distance: "5.01 KM / 3.11 MI",
    text: "DeathSpeed divided the entire fandom universe into two sides with one promise — the winning side goes free; the losing side stays in his grip forever. Choose The Salon or The Infinium. Run soul tokens. Answer trivia. Awaken the soul's fates token.",
  },
  {
    header: "Chapter Three · Sunday · Nov 1",
    title1: "DeathSpeed's",
    title2: "Mile",
    distance: "1 Mile · 5 Flag Zones",
    text: "Strap on a five-flag belt and run through fandom zones as DeathSpeed's hunters pursue each flag you carry. Scan corrupted Fandom Icons, answer trivia, free souls from DeathSpeed's grip.",
  },
];

function RaceCard({ event }) {
  return (
    <div className="font-poppins bg-transparent rounded-2xl p-1.5 flex flex-col gap-1">
      <span className="text-[6px] font-semibold tracking-widest uppercase text-white">
        {event.header}
      </span>
      <div>
        <p className="text-base font-black uppercase leading-none tracking-normal text-white m-0">
          {event.title1}
        </p>
        <p className="text-base font-black uppercase leading-none tracking-normal text-white m-0">
          {event.title2}
        </p>
      </div>
      <span className="self-start text-[6px] font-semibold tracking-wide text-black bg-white rounded-full px-2 py-0.5">
        {event.distance}
      </span>
      <p className="text-[7px] leading-snug tracking-normal text-white mt-0.5">
        {event.text}
      </p>
    </div>
  );
}

export default function RaceEventCards({ index }) {
  const event = raceEvents[index];
  return (
    <div className="bg-transparent p-1">
      <RaceCard event={event} />
    </div>
  );
}
