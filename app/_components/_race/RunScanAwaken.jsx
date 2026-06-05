// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { X } from "lucide-react";
// import { RaceCards } from "@/app/_data/data";
// import track1 from "../../_assests/race/track1.png";
// import track2 from "../../_assests/race/track2.png";

// import odysseyHeader from "../../_assests/race/modal1.png";
// import soulWarsHeader from "../../_assests/race/modal2.png";
// import deathspeedHeader from "../../_assests/race/modal3.png";

// const racesModalData = [
//   {
//     id: "1",
//     bg: "gold",
//     chapter: "Chapter One · The Final Mission",
//     image: odysseyHeader,
//     badge: null,
//     description: [
//       "The Soul Wars are over — but DeathSpeed is not done. In the aftermath of the faction battle, he reveals his true endgame: 13 Anchor Souls, the most powerful beings in the entire Soulverse, are still locked in his domain. Without them, the Soulverse cannot heal.",
//       "This is the final chapter. No sides. No factions. Every runner — Solari, Infinum, and all allies — runs together on the same mission through three narrative zones:",
//       {
//         bold: "What Was — Retrace the history of the Soulverse. The souls that built it. The moment DeathSpeed first appeared.",
//       },
//       {
//         bold: "What Is — The present. The scars. The battle still raging in the fandom universe.",
//       },
//       {
//         bold: "What If — The future only you can unlock. Free the Anchor Souls and restore everything.",
//       },
//       "Scan Fandom Icons posted along all 13 kilometres. Answer trivia to release each Anchor Soul's energy. The collective score of all 3,000 runners determines how many souls are freed by the time the last finisher crosses the line.",
//     ],
//     stats: [
//       { value: "13 KM", label: "Distance" },
//       { value: "3,000", label: "Runners" },
//       { value: "13", label: "Anchor Souls" },
//       { value: "NOV 1", label: "Race Day" },
//     ],
//   },
//   {
//     id: "2",
//     bg: "gray",
//     chapter: "Chapter Two · The War Begins",
//     image: soulWarsHeader,
//     badge: null,
//     description: [
//       "DeathSpeed pulled every soul in the fandom universe into his domain. His first move: divide them. He split all captured souls into two factions — The Solari and The Infinum — and declared one rule: the winning side goes free. The losing side stays.",
//       "Soul Wars 5K is a team race. You run as Solari or Infinum. Every kilometre of the course has Fandom Soul Token stations. Scan them. Answer fandom trivia correctly to awaken the soul attached to that token — and score points for your faction.",
//       "At the finish line, the tally is revealed. The faction with the most soul points freed wins DeathSpeed's promise. The winning faction advances free. The losing faction must face the Odyssey still under his shadow.",
//       {
//         bold: "Your faction is chosen at registration. It is permanent. You wear it. You run it. You own it.",
//       },
//     ],
//     stats: [
//       { value: "5.01 KM", label: "Distance" },
//       { value: "3,000", label: "Runners" },
//       { value: "2 Factions", label: "Solari / Infinum" },
//       { value: "OCT 31", label: "Race Day" },
//     ],
//   },
//   {
//     id: "3",
//     bg: "purple",
//     chapter: "The Villain · Origin Story",
//     image: deathspeedHeader,
//     badge: "⚡ Origin Unlocked ⚡",
//     description: [
//       "DeathSpeed was not always a villain. He was once the fastest soul in the Soulverse — a being of pure kinetic energy who ran between worlds, carrying messages, connecting realms, powering the entire fandom universe with his speed.",
//       "Then the fandom realms began to slow. As fewer people celebrated the stories, the energy that powered DeathSpeed began to drain. Desperate, he made a terrible choice: he began absorbing soul energy from others to keep himself running. He became addicted to it.",
//       "He created the Zomspeed — souls he had already corrupted, drained of their own identity, now existing only to serve him by hunting others. Their mission: strip every free soul of its components — one flag at a time.",
//       "The Mile is his domain. Five zones. Five flags. Each flag is a soul component he wants for himself. Runners who reach the finish with flags still intact have resisted his pull. Runners who lose all five flags? The curse follows them home.",
//     ],
//     stats: [
//       { value: "1 Mile", label: "Distance" },
//       { value: "1,000", label: "Runners" },
//       { value: "5 Zones", label: "Flag Zones" },
//       { value: "OCT 31", label: "Race Day" },
//     ],
//   },
// ];

// const backgrounds = {
//   gold: "bg-[linear-gradient(163.36deg,rgba(0,0,0,0.8)_20.65%,rgba(196,128,0,0.8)_80.75%)]",
//   gray: "bg-[linear-gradient(169.71deg,rgba(0,0,0,0.8)_19.38%,rgba(153,153,153,0.8)_84.06%)]",
//   purple:
//     "bg-[linear-gradient(167.94deg,rgba(0,0,0,0.8)_20.21%,rgba(206,32,130,0.8)_85.23%)]",
// };

// // ── Modal ─────────────────────────────────────────────────────────
// const RaceModal = ({ race, onClose }) => {
//   if (!race) return null;

//   return (
//     <div
//       className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
//       onClick={onClose}
//     >
//       <div
//         className={`relative w-full max-w-[480px] rounded-2xl overflow-hidden px-6 sm:px-8 py-8 max-h-[90vh] overflow-y-auto ${backgrounds[race.bg]}`}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Chapter Label */}
//         <p className="text-white/60 text-center uppercase tracking-[0.2em] text-[0.65rem] font-semibold mb-4">
//           {race.chapter}
//         </p>

//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-white/70 hover:text-white border border-white/30 p-1 rounded transition-colors"
//         >
//           <X size={14} />
//         </button>

//         {/* Header Image */}
//         <div className="flex justify-center mb-4">
//           <Image
//             src={race.image}
//             alt="race header"
//             className="w-full max-w-[200px] h-auto object-contain"
//           />
//         </div>

//         {/* Badge */}
//         {race.badge && (
//           <p className="text-white text-center text-[0.75rem] font-bold tracking-widest mb-4">
//             {race.badge}
//           </p>
//         )}

//         {/* Divider */}
//         <div className="border-t border-white/20 mb-5" />

//         {/* Description */}
//         <div className="text-white/90 text-[clamp(0.75rem,1.8vw,0.875rem)] leading-relaxed space-y-3 mb-6 font-poppins">
//           {race.description.map((block, i) =>
//             typeof block === "string" ? (
//               <p key={i}>{block}</p>
//             ) : (
//               <p key={i} className="font-bold">
//                 {block.bold}
//               </p>
//             ),
//           )}
//         </div>

//         {/* Divider */}
//         <div className="border-t border-white/20 mb-5" />

//         {/* Stats */}
//         <div className="flex justify-between text-white mb-6 px-2">
//           {race.stats.map((stat, i) => (
//             <div key={i} className="flex flex-col items-center gap-1">
//               <span className="font-[family-name:var(--font-league-gothic)] text-[clamp(1.2rem,3vw,1.8rem)] leading-none">
//                 {stat.value}
//               </span>
//               <span className="text-white/60 uppercase tracking-widest text-[0.6rem] font-semibold">
//                 {stat.label}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* CTA Button */}
//         <div className="flex justify-center">
//           <button className="font-[family-name:var(--font-league-gothic)] uppercase tracking-[0.1em] text-white border border-white/50 bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-6 py-2 text-[clamp(0.85rem,2vw,1rem)]">
//             Register for this Race →
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ── Track constants ───────────────────────────────────────────────
// const TRACK = {
//   wrapper: { top: "13%", bottom: "0%", left: "28%", width: "148%" },
//   upper: { height: "43%" },
//   lowerContainer: { top: "47%", bottom: "0%", right: "60%", width: "125%" },
//   lower: { height: "75%" },
// };

// // ── RaceCard ──────────────────────────────────────────────────────
// const RaceCard = ({
//   id,
//   image,
//   imageAlt,
//   innerImage,
//   innerMobile,
//   position,
//   contentPaddingTop,
//   onReadStory,
// }) => {
//   const { component: InnerMobile, index } = innerMobile;

//   return (
//     <div className="absolute z-10" style={position}>
//       <div className="relative w-[125%] sm:w-full">
//         <Image
//           src={image}
//           alt={imageAlt}
//           className="w-full h-auto object-contain"
//         />

//         {/* Inner content */}
//         <div
//           className="absolute inset-0 flex flex-col justify-start items-center"
//           style={{ paddingTop: contentPaddingTop }}
//         >
//           {/* Desktop — static image */}
//           <Image
//             src={innerImage}
//             alt={`${imageAlt} inner`}
//             className="hidden md:block pt-3 md:pt-8 object-contain w-[52%] sm:w-[52%] md:w-[55%] lg:w-[94%] max-w-[25rem] h-auto"
//           />

//           {/* Mobile — React component */}
//           <div className="block md:hidden pt-5 pb-1 w-[58%] sm:w-[52%]">
//             <InnerMobile index={index} />
//           </div>

//           <button
//             className="flex items-center gap-1 bg-[#1E1E1E80] hover:bg-[#444444] transition-colors px-0 py-0 md:px-2 md:py-1 rounded-sm border-b border-t border-[#FFC400]"
//             onClick={() => onReadStory(id)}
//           >
//             <span className="text-[8px] sm:text-[10px]">📖</span>
//             <span className="text-white font-bold uppercase tracking-[0.1em] text-[7px] sm:text-[9px] font-poppins">
//               Read the Story
//             </span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ── Main Section ──────────────────────────────────────────────────
// const RunScanAwaken = () => {
//   const [activeRaceId, setActiveRaceId] = useState(null);

//   const activeRace = racesModalData.find((r) => r.id === activeRaceId) || null;

//   return (
//     <>
//       <section className="w-full text-white overflow-hidden">
//         {/* Track + Cards canvas */}
//         <div className="relative w-full" style={{ paddingBottom: "270.5%" }}>
//           {/* ── Header — just below card 1 ── */}
//           {/* ── Header — just below card 1 ── */}
//           <div
//             className="absolute z-20 px-4 flex flex-row items-stretch gap-3"
//             style={{ top: "37%", left: "0%" }}
//           >
//             {/* Vertical white line */}
//             <div className="w-[3px] bg-white rounded-full" />

//             <h2 className="uppercase leading-none font-[family-name:var(--font-league-gothic)]">
//               <span className="block text-white text-[clamp(3rem,12vw,7rem)]">
//                 RUN
//               </span>
//               <span className="block text-white text-[clamp(3rem,12vw,7rem)]">
//                 SCAN
//               </span>
//               <span className="block text-[#FFC400] text-[clamp(3rem,12vw,7rem)]">
//                 AWAKEN
//               </span>
//             </h2>
//           </div>
//           {/* Track imagery */}
//           <div
//             className="absolute"
//             style={{
//               top: TRACK.wrapper.top,
//               bottom: TRACK.wrapper.bottom,
//               left: TRACK.wrapper.left,
//               width: TRACK.wrapper.width,
//             }}
//           >
//             <div
//               className="absolute inset-x-0 top-0"
//               style={{ height: TRACK.upper.height }}
//             >
//               <Image
//                 src={track2}
//                 alt="Track upper"
//                 fill
//                 priority
//                 className="object-fill"
//               />
//             </div>
//             <div
//               className="absolute"
//               style={{
//                 top: TRACK.lowerContainer.top,
//                 bottom: TRACK.lowerContainer.bottom,
//                 right: TRACK.lowerContainer.right,
//                 width: TRACK.lowerContainer.width,
//               }}
//             >
//               <div
//                 className="absolute inset-x-0 top-0"
//                 style={{ height: TRACK.lower.height }}
//               >
//                 <Image
//                   src={track1}
//                   alt="Track lower"
//                   fill
//                   priority
//                   className="object-fill"
//                 />
//               </div>
//             </div>
//           </div>

//           {RaceCards.map((card) => (
//             <RaceCard
//               key={card.id}
//               {...card}
//               onReadStory={(id) => setActiveRaceId(id)}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Modal */}
//       <RaceModal race={activeRace} onClose={() => setActiveRaceId(null)} />
//     </>
//   );
// };

// export default RunScanAwaken;

// import Image from "next/image";
// import trackone from "../../_svg/Track1.svg";
// import tracktwo from "../../_svg/Track2.svg";
// import deathspeed from "../../_assests/deathspeed.png";

// const RunScanAwaken = () => {
//   return (
//     <div style={{ overflow: "hidden" }}>
//       <style>{`
// .track-wrapper { margin-top: -320px; }        /* < 375px (tiny phones) */

// @media (min-width: 375px) {
//   .track-wrapper { margin-top: -380px; }      /* small phones */
// }
// @media (min-width: 425px) {
//   .track-wrapper { margin-top: -400px; }      /* large phones */
// }
// @media (min-width: 640px) {
//   .track-wrapper { margin-top: -400px; }      /* small tablets */
// }
// @media (min-width: 768px) {
//   .track-wrapper { margin-top: -710px; }     /* tablets */
// }
// @media (min-width: 1024px) {
//   .track-wrapper { margin-top: -1530px; }     /* small laptops */
// }
// @media (min-width: 1280px) {
//   .track-wrapper { margin-top: -1770px; }     /* laptops */
// }
// @media (min-width: 1440px) {
//   .track-wrapper { margin-top: -1770px; }     /* large laptops */
// }
// @media (min-width: 1536px) {
//   .track-wrapper { margin-top: -1600px; }     /* desktops */
// }
// @media (min-width: 1920px) {
//   .track-wrapper { margin-top: -1900px; }     /* large desktops */
// }
//       `}</style>

//       <div className="relative w-full overflow-hidden flex justify-center">
//         <Image
//           src={deathspeed}
//           alt="death speed"
//           style={{ width: "160%", maxWidth: "none", height: "auto" }}
//         />
//       </div>

//       <div
//         className="flex flex-col items-center w-full pb-32 track-wrapper"
//         style={{
//           overflow: "visible",
//         }}
//       >
//         {/* ══ BLOCK 1: Track 1 ══ */}
//         <div className="relative" style={{ overflow: "visible" }}>
//           <Image
//             src={trackone}
//             alt="Track 1"
//             className="w-full block "
//             // style={{ marginTop: "80px" }}
//           />

//           <div
//             className="absolute z-10 text-center tracking-tight"
//             style={{
//               top: "16px",
//               left: "43%",
//               transform: "translateX(-20%)",
//               width: "250px",
//               background:
//                 "linear-gradient(to bottom right, rgba(153,153,153,1), rgba(0,0,0,1))",
//               borderRadius: "30px",
//               padding: "16px 24px",
//               backdropFilter: "blur(6px)",
//               boxShadow:
//                 "0 12px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.15)",
//             }}
//           >
//             <h2
//               className="text-white uppercase mb-1 font-[family-name:var(--font-league-gothic)]"
//               style={{ fontSize: "30px" }}
//             >
//               Soul Wars 5K
//             </h2>
//             <p
//               className="text-white leading-relaxed font-poppins"
//               style={{ fontSize: "9px" }}
//             >
//               DeathSpeed divided the entire fandom universe into two sides with
//               one promise — the winning side goes free, the losing side stays in
//               his grip forever. Choose The Solari or The Infinum. Run. Scan soul
//               tokens. Answer trivia. Awaken the souls he&apos;s taken prisoner.
//             </p>
//           </div>
//         </div>

//         {/* DeathSpeed's Mile */}
//         <div
//           className="relative z-20 flex items-center justify-center text-center"
//           style={{
//             marginTop: "-300px",
//             marginBottom: "-80px",
//             marginLeft: "70px",
//             backgroundColor: "#f5c518",
//             borderRadius: "50%",
//             width: "600px",
//             height: "350px",
//             flexShrink: 0,
//             boxShadow: "0 20px 30px rgba(255,255,200,0.6)",
//             overflow: "visible",
//           }}
//         >
//           <h1
//             className="text-white font-medium leading-none font-[family-name:var(--font-league-gothic)]"
//             style={{
//               fontSize: "90px",
//               textShadow: "2px 2px 8px rgba(0,0,0,0.45)",
//               letterSpacing: "0.02em",
//             }}
//           >
//             DeathSpeed&apos;s
//             <br />
//             Mile
//           </h1>
//         </div>

//         {/* ══ BLOCK 2: Track 2 ══ */}
//         <div
//           className="relative"
//           style={{
//             // width: "600px",
//             overflow: "visible",
//             paddingBottom: "120px",
//           }}
//         >
//           <Image src={tracktwo} alt="Track 2" className="w-full block" />

//           {/* RUN / SCAN / AWAKEN */}
//           <div
//             className="absolute z-20 flex flex-row items-center gap-4 leading-none uppercase"
//             style={{
//               top: "10%",
//               left: "-10%",
//               fontWeight: 900,
//             }}
//           >
//             {/* vertical line */}
//             <div
//               style={{
//                 width: "3px",
//                 backgroundColor: "white",
//                 borderRadius: "9999px",
//                 alignSelf: "stretch",
//                 minHeight: "100%",
//               }}
//             />

//             {/* text */}
//             <h2
//               className="uppercase leading-none font-[family-name:var(--font-league-gothic)]"
//               style={{ fontSize: "50px" }}
//             >
//               <span className="block text-white">RUN</span>
//               <span className="block text-white">SCAN</span>
//               <span className="block text-[#FFC400]">AWAKEN</span>
//             </h2>
//           </div>

//           {/* Odyssey 13K */}
//           <div
//             className="absolute z-20 text-center"
//             style={{
//               bottom: "30px",
//               left: "60%",
//               transform: "translateX(-50%)",
//               width: "75%",
//               background:
//                 "linear-gradient(to bottom right, rgba(0,0,0,1), rgba(206, 32, 130, 1))",
//               borderRadius: "20px",
//               padding: "16px 24px",
//               boxShadow:
//                 "0 15px 35px rgba(0, 0, 0, 0.45), 0 0 20px rgba(206, 32, 130, 0.35)",
//             }}
//           >
//             <h2
//               className="text-white font-black uppercase mb-2 font-[family-name:var(--font-league-gothic)]"
//               style={{ fontSize: "40px", letterSpacing: "0.08em" }}
//             >
//               Odyssey 13K
//             </h2>
//             <p
//               className="text-white font-poppins"
//               style={{ fontSize: "15px", lineHeight: 1.6 }}
//             >
//               Strap on a five-flag belt and run through fandom zones as Zomspeed
//               performers hunt each flag you carry.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RunScanAwaken;

import Image from "next/image";
import trackone from "../../_svg/Track1.svg";
import tracktwo from "../../_svg/Track2.svg";
import deathspeed from "../../_assests/deathspeed.png";

const RunScanAwaken = () => {
  return (
    <div style={{ overflow: "hidden" }}>
      <style>{`

        /* =============================================
           TRACK WRAPPER — vertical offset from hero
           ============================================= */

        /* iPhone 5 (320px) */
        .track-wrapper { margin-top: -320px; }

        /* iPhone SE (375px) */
        @media (min-width: 375px) {
          .track-wrapper { margin-top: -500px; }
        }

        /* iPhone XR / 14 (425px) */
        @media (min-width: 425px) {
          .track-wrapper { margin-top: -570px; }
        }

        /* Large phones landscape (640px) */
        @media (min-width: 640px) {
          .track-wrapper { margin-top: -579px; }
        }

        /* iPad Mini portrait (768px) */
        @media (min-width: 768px) {
          .track-wrapper { margin-top: -710px; }
        }

        /* iPad Pro landscape (1024px) */
        @media (min-width: 1024px) {
          .track-wrapper { margin-top: -1530px; }
        }

        /* MacBook Air (1280px) */
        @media (min-width: 1280px) {
          .track-wrapper { margin-top: -1770px; }
        }

        /* MacBook Pro 14" (1440px) */
        @media (min-width: 1440px) {
          .track-wrapper { margin-top: -1770px; }
        }

        /* 1080p Desktop (1536px) */
        @media (min-width: 1536px) {
          .track-wrapper { margin-top: -1600px; }
        }

        /* 4K Desktop (1920px) */
        @media (min-width: 1920px) {
          .track-wrapper { margin-top: -1900px; }
        }


        /* =============================================
           DEATHSPEED ELLIPSE — size, margin, font
           ============================================= */

        /* 4K Desktop (1920px+) */
        .deathspeed-ellipse {
          width: 600px;
          height: 350px;
          margin-top: -300px;
          margin-bottom: -80px;
          margin-left: 70px;
          font-size: 90px;
        }

        /* MacBook Pro 14" (max 1440px) */
        @media (max-width: 1440px) {
          .deathspeed-ellipse { width: 600px; height: 350px; margin-top: -300px; margin-bottom: -80px; margin-left: 70px; font-size: 90px; }
        }

        /* MacBook Air (max 1280px) */
        @media (max-width: 1280px) {
          .deathspeed-ellipse { width: 600px; height: 350px; margin-top: -300px; margin-bottom: -80px; margin-left: 70px; font-size: 90px; }
        }

        /* iPad Pro landscape (max 1024px) */
        @media (max-width: 1024px) {
          .deathspeed-ellipse { width: 600px; height: 350px; margin-top: -300px; margin-bottom: -80px; margin-left: 70px; font-size: 90px; }
        }

        /* iPad Mini portrait (max 768px) */
        @media (max-width: 768px) {
          .deathspeed-ellipse { width: 300px; height: 175px; margin-top: -110px; margin-bottom: -60px; margin-left: 20px; font-size: 45px; }
        }

        /* iPhone XR / 14 (max 600px) */
        @media (max-width: 600px) {
         .deathspeed-ellipse { width: 300px; height: 130px; margin-top: -110px; margin-bottom: -40px; margin-left: 25px; font-size: 50px; }
        }

        /* iPhone 13 Mini (max 480px) */
        @media (max-width: 480px) {
          .deathspeed-ellipse { width: 300px; height: 150px; margin-top: -110px; margin-bottom: -40px; margin-left: 25px; font-size: 50px; }
        }

        /* iPhone SE (max 375px) */
        @media (max-width: 375px) {
          .deathspeed-ellipse { width: 250px; height: 130px; margin-top: -90px; margin-bottom: -35px; margin-left: 15px; font-size: 40px; }
        }

        /* iPhone 5 (max 320px) */
        @media (max-width: 320px) {
          .deathspeed-ellipse { width: 250px; height: 130px; margin-top: -90px; margin-bottom: -35px; margin-left: 15px; font-size: 40px; }
        }


        /* =============================================
           SOUL WARS CARD — position & font sizes
           ============================================= */

        /* 4K Desktop (1920px+) */
        .soul-wars-card { top: 16px; left: 43%; transform: translateX(-20%); width: 250px; }
        .soul-wars-card h2 { font-size: 30px; }
        .soul-wars-card p  { font-size: 9px; }

        /* MacBook Pro 14" (max 1440px) */
        @media (max-width: 1440px) {
          .soul-wars-card { top: 30px; left: 43%; transform: translateX(-20%); width: 240px; }
          .soul-wars-card h2 { font-size: 28px; }
          .soul-wars-card p  { font-size: 9px; }
        }

        /* MacBook Air (max 1280px) */
        @media (max-width: 1280px) {
          .soul-wars-card { top: 30px; left: 43%; transform: translateX(-20%); width: 220px; }
          .soul-wars-card h2 { font-size: 26px; }
          .soul-wars-card p  { font-size: 8.5px; }
        }

        /* iPad Pro landscape (max 1024px) */
        @media (max-width: 1024px) {
          .soul-wars-card { top: 29px; left: 42%; transform: translateX(-20%); width: 200px; }
          .soul-wars-card h2 { font-size: 24px; }
          .soul-wars-card p  { font-size: 8px; }
        }

        /* iPad Mini portrait (max 768px) */
        @media (max-width: 768px) {
          .soul-wars-card { top: 16px; left: 40%; transform: translateX(-20%); width: 180px; }
          .soul-wars-card h2 { font-size: 22px; }
          .soul-wars-card p  { font-size: 7px; }
        }

        /* iPhone XR / 14 (max 600px) */
        @media (max-width: 600px) {
          .soul-wars-card { top: 5px; left: 39%; transform: translateX(-20%); width: 160px; }
          .soul-wars-card h2 { font-size: 20px; }
          .soul-wars-card p  { font-size: 6.5px; }
        }

        /* iPhone 13 Mini (max 480px) */
        @media (max-width: 480px) {
          .soul-wars-card { top: -50px; left: 38%; transform: translateX(-20%); width: 140px; }
          .soul-wars-card h2 { font-size: 18px; }
          .soul-wars-card p  { font-size: 6px; }
        }

        /* iPhone SE (max 375px) */
        @media (max-width: 375px) {
          .soul-wars-card { top: -50px; left: 35%; transform: translateX(-20%); width: 120px; }
          .soul-wars-card h2 { font-size: 15px; }
          .soul-wars-card p  { font-size: 5.5px; }
        }

        /* iPhone 5 (max 320px) */
        @media (max-width: 320px) {
         .soul-wars-card { top: -50px; left: 35%; transform: translateX(-20%); width: 120px; }
          .soul-wars-card h2 { font-size: 15px; }
          .soul-wars-card p  { font-size: 5.5px; }
        }


        /* =============================================
           RUN SCAN AWAKEN — position & font size
           ============================================= */

        /* 4K Desktop (1920px+) */
        .run-scan-awaken { top: 10%; left: -10%; }
        .run-scan-awaken h2 { font-size: 50px; }

        /* MacBook Pro 14" (max 1440px) */
        @media (max-width: 1440px) {
          .run-scan-awaken { top: 10%; left: -10%; }
          .run-scan-awaken h2 { font-size: 46px; }
        }

        /* MacBook Air (max 1280px) */
        @media (max-width: 1280px) {
          .run-scan-awaken { top: 10%; left: -10%; }
          .run-scan-awaken h2 { font-size: 42px; }
        }

        /* iPad Pro landscape (max 1024px) */
        @media (max-width: 1024px) {
          .run-scan-awaken { top: 10%; left: -10%; }
          .run-scan-awaken h2 { font-size: 38px; }
        }

        /* iPad Mini portrait (max 768px) */
        @media (max-width: 768px) {
          .run-scan-awaken { top: 10%; left: -5%; }
          .run-scan-awaken h2 { font-size: 32px; }
        }

        /* iPhone XR / 14 (max 600px) */
        @media (max-width: 600px) {
          .run-scan-awaken { top: 10%; left: -2%; }
          .run-scan-awaken h2 { font-size: 28px; }
        }

        /* iPhone 13 Mini (max 480px) */
        @media (max-width: 480px) {
          .run-scan-awaken { top: 10%; left: 0%; }
          .run-scan-awaken h2 { font-size: 24px; }
        }

        /* iPhone SE (max 375px) */
        @media (max-width: 375px) {
          .run-scan-awaken { top: 10%; left: 0%; }
          .run-scan-awaken h2 { font-size: 20px; }
        }

        /* iPhone 5 (max 320px) */
        @media (max-width: 320px) {
          .run-scan-awaken { top: 10%; left: 0%; }
          .run-scan-awaken h2 { font-size: 17px; }
        }


        /* =============================================
           ODYSSEY CARD — position & font sizes
           ============================================= */

        /* 4K Desktop (1920px+) */
        .odyssey-card { bottom: 30px; left: 60%; transform: translateX(-50%); width: 75%; }
        .odyssey-card h2 { font-size: 40px; }
        .odyssey-card p  { font-size: 15px; }

        /* MacBook Pro 14" (max 1440px) */
        @media (max-width: 1440px) {
          .odyssey-card { bottom: 30px; left: 60%; transform: translateX(-50%); width: 75%; }
          .odyssey-card h2 { font-size: 38px; }
          .odyssey-card p  { font-size: 14px; }
        }

        /* MacBook Air (max 1280px) */
        @media (max-width: 1280px) {
          .odyssey-card { bottom: 30px; left: 60%; transform: translateX(-50%); width: 75%; }
          .odyssey-card h2 { font-size: 35px; }
          .odyssey-card p  { font-size: 13px; }
        }

        /* iPad Pro landscape (max 1024px) */
        @media (max-width: 1024px) {
          .odyssey-card { bottom: 30px; left: 60%; transform: translateX(-50%); width: 75%; }
          .odyssey-card h2 { font-size: 32px; }
          .odyssey-card p  { font-size: 12px; }
        }

        /* iPad Mini portrait (max 768px) */
        @media (max-width: 768px) {
          .odyssey-card { bottom: 30px; left: 50%; transform: translateX(-50%); width: 85%; }
          .odyssey-card h2 { font-size: 28px; }
          .odyssey-card p  { font-size: 11px; }
        }

        /* iPhone XR / 14 (max 600px) */
        @media (max-width: 600px) {
          .odyssey-card { bottom: 25px; left: 50%; transform: translateX(-50%); width: 88%; }
          .odyssey-card h2 { font-size: 24px; }
          .odyssey-card p  { font-size: 10px; }
        }

        /* iPhone 13 Mini (max 480px) */
        @media (max-width: 480px) {
          .odyssey-card { bottom: 50px; left: 60%; transform: translateX(-50%); width: 70%; }
          .odyssey-card h2 { font-size: 20px; }
          .odyssey-card p  { font-size: 9px; }
        }

        /* iPhone SE (max 375px) */
        @media (max-width: 375px) {
          .odyssey-card { bottom: 50px; left: 60%; transform: translateX(-50%); width: 65%; }
          .odyssey-card h2 { font-size: 17px; }
          .odyssey-card p  { font-size: 8px; }
        }

        /* iPhone 5 (max 320px) */
        @media (max-width: 320px) {
           .odyssey-card { bottom: 50px; left: 60%; transform: translateX(-50%); width: 65%; }
          .odyssey-card h2 { font-size: 17px; }
          .odyssey-card p  { font-size: 8px; }
        }

      `}</style>

      <div className="relative w-full overflow-hidden flex justify-center">
        <Image
          src={deathspeed}
          alt="death speed"
          style={{ width: "160%", maxWidth: "none", height: "auto" }}
        />
      </div>

      <div
        className="flex flex-col items-center w-full pb-32 track-wrapper"
        style={{ overflow: "visible" }}
      >
        {/* ══ BLOCK 1: Track 1 ══ */}
        <div className="relative" style={{ overflow: "visible" }}>
          <Image src={trackone} alt="Track 1" className="w-full block" />

          <div
            className="absolute z-10 text-center tracking-tight soul-wars-card"
            style={{
              background:
                "linear-gradient(to bottom right, rgba(153,153,153,1), rgba(0,0,0,1))",
              borderRadius: "30px",
              padding: "16px 24px",
              backdropFilter: "blur(6px)",
              boxShadow:
                "0 12px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 255, 255, 0.15)",
            }}
          >
            <h2 className="text-white uppercase mb-1 font-[family-name:var(--font-league-gothic)]">
              Soul Wars 5K
            </h2>
            <p className="text-white leading-relaxed font-poppins">
              DeathSpeed divided the entire fandom universe into two sides with
              one promise — the winning side goes free, the losing side stays in
              his grip forever. Choose The Solari or The Infinum. Run. Scan soul
              tokens. Answer trivia. Awaken the souls he&apos;s taken prisoner.
            </p>
          </div>
        </div>

        {/* ══ DeathSpeed's Mile ══ */}
        <div
          className="deathspeed-ellipse relative z-20 flex items-center justify-center text-center"
          style={{
            backgroundColor: "#f5c518",
            borderRadius: "50%",
            flexShrink: 0,
            boxShadow: "0 20px 30px rgba(255,255,200,0.6)",
            overflow: "visible",
          }}
        >
          <h1
            className="text-white font-medium leading-none font-[family-name:var(--font-league-gothic)]"
            style={{
              fontSize: "inherit",
              textShadow: "2px 2px 8px rgba(0,0,0,0.45)",
              letterSpacing: "0.02em",
            }}
          >
            DeathSpeed&apos;s
            <br />
            Mile
          </h1>
        </div>

        {/* ══ BLOCK 2: Track 2 ══ */}
        <div
          className="relative"
          style={{ overflow: "visible", paddingBottom: "120px" }}
        >
          <Image src={tracktwo} alt="Track 2" className="w-full block" />

          {/* RUN / SCAN / AWAKEN */}
          <div
            className="absolute z-20 flex flex-row items-center gap-4 leading-none uppercase run-scan-awaken"
            style={{ fontWeight: 900 }}
          >
            <div
              style={{
                width: "3px",
                backgroundColor: "white",
                borderRadius: "9999px",
                alignSelf: "stretch",
                minHeight: "100%",
              }}
            />
            <h2 className="uppercase leading-none font-[family-name:var(--font-league-gothic)]">
              <span className="block text-white">RUN</span>
              <span className="block text-white">SCAN</span>
              <span className="block text-[#FFC400]">AWAKEN</span>
            </h2>
          </div>

          {/* Odyssey 13K */}
          <div
            className="absolute z-20 text-center odyssey-card"
            style={{
              background:
                "linear-gradient(to bottom right, rgba(0,0,0,1), rgba(206, 32, 130, 1))",
              borderRadius: "20px",
              padding: "16px 24px",
              boxShadow:
                "0 15px 35px rgba(0, 0, 0, 0.45), 0 0 20px rgba(206, 32, 130, 0.35)",
            }}
          >
            <h2 className="text-white font-black uppercase mb-2 font-[family-name:var(--font-league-gothic)]">
              Odyssey 13K
            </h2>
            <p className="text-white font-poppins" style={{ lineHeight: 1.6 }}>
              Strap on a five-flag belt and run through fandom zones as Zomspeed
              performers hunt each flag you carry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RunScanAwaken;
