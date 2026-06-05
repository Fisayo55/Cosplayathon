// const Cosquest = () => {
//   return (
//     <div className="w-full max-w-5xl mx-auto gap-6">
//       {/* Divider */}
//       <div className="border-t border-white mx-6 sm:mx-8 mb-8" />

//       {/* Body */}
//       <div className="px-6 sm:px-8 space-y-4 mb-8 text-white/90 font-poppins text-sm sm:text-base lg:text-lg leading-relaxed">
//         <p>
//           CoSQuest is the festival-wide soul awakening scavenger hunt running
//           across all three days of the Cosplayathon Fandom Race Series. It is
//           the connective tissue between the races and the broader festival — and{" "}
//           <strong>anyone at the event can play</strong>. You do not need to run
//           a race.
//         </p>
//         <p>
//           Throughout the festival grounds, QR-coded Soul Token stations are
//           placed at key locations — each one representing a soul DeathSpeed has
//           imprisoned inside a Fandom Icon. Open the CRS app, find the station,
//           and scan the token. Answer the trivia questions correctly to free that
//           soul and score points. The competitive window lasts one hour. First to
//           complete all characters wins.
//         </p>
//       </div>

//       <div className="border-t border-white mx-6 sm:mx-8 mb-8" />

//       {/* Two Column Info Cards */}
//       <div className="px-6 sm:px-8 grid grid-cols-2 gap-4 mb-8">
//         {/* Who can play */}
//         <div className="border border-white rounded-xl p-4 sm:p-5 bg-[#CE2082]">
//           <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-widest mb-3 font-poppins">
//             Who can play
//           </p>
//           <ul className="text-white text-xs sm:text-sm lg:text-base font-poppins space-y-2 leading-relaxed">
//             <li>Race runners (free)</li>
//             <li>Festival-only attendees</li>
//             <li>Walk-in public</li>
//             <li>Everyone. All of you.</li>
//           </ul>
//         </div>

//         {/* How to win */}
//         <div className="border border-white rounded-xl p-4 sm:p-5 bg-[#CE2082]">
//           <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-widest mb-3 font-poppins">
//             How to win
//           </p>
//           <ul className="text-white text-xs sm:text-sm lg:text-base font-poppins space-y-2 leading-relaxed">
//             <li>Scan soul tokens</li>
//             <li>Answer trivia correctly</li>
//             <li>Complete all characters</li>
//             <li>First place in 1-hour window</li>
//           </ul>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-white mx-6 sm:mx-8 mb-8" />

//       {/* Stats */}
//       <div className="flex justify-between text-white px-6 sm:px-8 mb-8">
//         {[
//           { value: "3 DAYS", label: "Oct 30–Nov 1" },
//           { value: "Multiple", label: "DAILY WINDOWS" },
//           { value: "Top 3", label: "WIN PRIZES" },
//           { value: "Free", label: "WITH RACE REG" },
//         ].map((stat, i) => (
//           <div key={i} className="flex flex-col items-center gap-1 py-2">
//             <span className="font-[family-name:var(--font-league-gothic)] text-3xl sm:text-4xl lg:text-4xl leading-none font-black tracking-widest whitespace-nowrap">
//               {stat.value}
//             </span>
//             <span className="text-white/60 uppercase tracking-widest text-[1rem] sm:text-sm font-semibold text-center leading-tight whitespace-nowrap">
//               {stat.label}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Cosquest;

const Cosquest = () => {
  return (
    <div className="w-full max-w-5xl mx-auto gap-10">
      {/* Divider */}
      <div className="border-t border-white mx-4 sm:mx-6 md:mx-8 mb-8" />

      {/* Body */}
      <div className="px-4 sm:px-6 md:px-8 space-y-4 mb-8 text-white/90 font-poppins text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
        <p>
          CoSQuest is the festival-wide soul awakening scavenger hunt running
          across all three days of the Cosplayathon Fandom Race Series. It is
          the connective tissue between the races and the broader festival — and{" "}
          <strong>anyone at the event can play</strong>. You do not need to run
          a race.
        </p>

        <p>
          Throughout the festival grounds, QR-coded Soul Token stations are
          placed at key locations — each one representing a soul DeathSpeed has
          imprisoned inside a Fandom Icon. Open the CRS app, find the station,
          and scan the token. Answer the trivia questions correctly to free that
          soul and score points. The competitive window lasts one hour. First to
          complete all characters wins.
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-white mx-4 sm:mx-6 md:mx-8 mb-8" />

      {/* Two Column Info Cards */}
      <div className="px-4 sm:px-6 md:px-8 grid grid-cols-2 gap-2 sm:gap-4 mb-8">
        {/* Who can play */}
        <div className="border border-[#CE2082] rounded-xl p-3 sm:p-4 md:p-5 bg-[#CE2082]">
          <p className="text-white font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-widest mb-3 font-poppins">
            Who can play
          </p>

          <ul className="text-white text-[10px] sm:text-xs md:text-sm lg:text-base font-poppins space-y-2 leading-relaxed">
            <li>Race runners (free)</li>
            <li>Festival-only attendees</li>
            <li>Walk-in public</li>
            <li>Everyone. All of you.</li>
          </ul>
        </div>

        {/* How to win */}
        <div className="border border-[#CE2082] rounded-xl p-3 sm:p-4 md:p-5 bg-[#CE2082]">
          <p className="text-white font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-widest mb-3 font-poppins">
            How to win
          </p>

          <ul className="text-white text-[10px] sm:text-xs md:text-sm lg:text-base font-poppins space-y-2 leading-relaxed">
            <li>Scan soul tokens</li>
            <li>Answer trivia correctly</li>
            <li>Complete all characters</li>
            <li>First place in 1-hour window</li>
          </ul>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-white px-4 sm:px-6 md:px-8 mb-8 gap-2">
        {[
          { value: "3 DAYS", label: "Oct 30–Nov 1" },
          { value: "Multiple", label: "DAILY WINDOWS" },
          { value: "Top 3", label: "WIN PRIZES" },
          { value: "Free", label: "WITH RACE REG" },
        ].map((stat, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-1 py-2 min-w-0 flex-1"
          >
            <span className="font-[family-name:var(--font-league-gothic)] text-lg sm:text-2xl md:text-3xl lg:text-4xl leading-none font-black tracking-wider whitespace-nowrap">
              {stat.value}
            </span>

            <span className="text-white/60 uppercase tracking-wider text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-semibold text-center leading-tight">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cosquest;
