// import Image from "next/image";

// export default function Card({
//   realmNumber,
//   title,
//   description,
//   cardBg,
//   characterImage,
//   bgImage,
//   groupImage,
// }) {
//   return (
//     <div className="pt-40 relative">
//       <div
//         className="relative flex flex-col md:flex-row rounded-3xl overflow-hidden"
//         style={{
//           background: cardBg,
//           boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)`,
//           minHeight: "400px",
//         }}
//       >
//         <div className="flex flex-col flex-1 px-10 py-10 md:px-14 md:py-12 z-10">
//           <p
//             className="text-white/80 text-xs tracking-[0.3em] uppercase mb-6 flex items-center gap-2"
//             style={{
//               fontFamily: "var(--font-barlow, Barlow, sans-serif)",
//               fontWeight: 600,
//             }}
//           >
//             <span className="inline-block w-6 h-[2px] bg-white/60" />
//             {realmNumber}
//           </p>
//           <h2
//             className="uppercase leading-none mb-6 text-white"
//             style={{
//               fontFamily:
//                 "var(--font-league-gothic, 'League Gothic', sans-serif)",
//               fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
//               letterSpacing: "0.02em",
//               textShadow: "0 2px 20px rgba(0,0,0,0.4)",
//             }}
//           >
//             {title}
//           </h2>
//           <p
//             className="text-white/85 leading-relaxed mb-10"
//             style={{
//               fontFamily: "var(--font-barlow, Barlow, sans-serif)",
//               fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
//               maxWidth: "46ch",
//             }}
//           >
//             {description}
//           </p>
//           {groupImage && (
//             <div className="mt-auto">
//               <Image
//                 src={groupImage.src}
//                 alt={groupImage.alt}
//                 width={groupImage.width}
//                 height={groupImage.height}
//                 className="object-contain object-left-bottom"
//                 style={{ maxHeight: "220px", width: "auto" }}
//               />
//             </div>
//           )}
//         </div>

//         <div className="absolute inset-y-0 right-0 w-full md:w-[55%] pointer-events-none">
//           {bgImage && (
//             <Image
//               src={bgImage.src}
//               alt={bgImage.alt}
//               fill
//               className="object-cover object-center"
//               style={{ opacity: 0.45 }}
//             />
//           )}
//           <div
//             className="absolute inset-y-0 left-0 w-48 pointer-events-none"
//             style={{
//               background: `linear-gradient(to right, ${cardBg} 0%, transparent 100%)`,
//             }}
//           />
//           <div
//             className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
//             style={{
//               background: `linear-gradient(to top, ${cardBg} 0%, transparent 100%)`,
//             }}
//           />
//           <div
//             className="absolute inset-0 pointer-events-none"
//             style={{ background: `${cardBg}88` }}
//           />
//         </div>
//       </div>
//       {characterImage && (
//         <div
//           className="absolute right-0 md:right-8 bottom-0 pointer-events-none z-20"
//           style={{ top: 0 }}
//         >
//           <Image
//             src={characterImage.src}
//             alt={characterImage.alt}
//             width={characterImage.width}
//             height={characterImage.height}
//             className="h-full w-auto object-contain object-bottom"
//             style={{
//               filter: `drop-shadow(0 16px 48px rgba(0,0,0,0.7))`,
//             }}
//           />
//         </div>
//       )}
//     </div>
//   );
// }

import Image from "next/image";

export default function Card({
  realmNumber,
  title,
  description,
  cardBg,
  characterImage,
  bgImage,
  groupImage,
}) {
  return (
    <div className="pt-40 relative">
      <div
        className="relative flex flex-col md:flex-row rounded-3xl overflow-hidden"
        style={{
          background: cardBg,
          boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)`,
          minHeight: "400px",
        }}
      >
        <div className="flex flex-col flex-1 px-10 py-10 md:px-14 md:py-12 z-10">
          <p
            className="text-white/80 text-xs tracking-[0.3em] uppercase mb-6 flex items-center gap-2"
            style={{
              fontFamily: "var(--font-barlow, Barlow, sans-serif)",
              fontWeight: 600,
            }}
          >
            <span className="inline-block w-6 h-[2px] bg-white/60" />
            {realmNumber}
          </p>
          <h2
            className="uppercase leading-none mb-6 text-white"
            style={{
              fontFamily:
                "var(--font-league-gothic, 'League Gothic', sans-serif)",
              fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
              letterSpacing: "0.02em",
              textShadow: "0 2px 20px rgba(0,0,0,0.4)",
            }}
          >
            {title}
          </h2>
          <p
            className="text-white/85 leading-relaxed mb-10"
            style={{
              fontFamily: "var(--font-barlow, Barlow, sans-serif)",
              fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
              maxWidth: "46ch",
            }}
          >
            {description}
          </p>
          {groupImage && (
            <div className="mt-auto">
              <Image
                src={groupImage.src}
                alt={groupImage.alt}
                width={groupImage.width}
                height={groupImage.height}
                className="object-contain object-left-bottom"
                style={{ height: "320px", width: "auto" }}
              />
            </div>
          )}
        </div>

        <div className="absolute inset-y-0 right-0 w-full md:w-[55%] pointer-events-none">
          {bgImage && (
            <Image
              src={bgImage.src}
              alt={bgImage.alt}
              fill
              className="object-cover object-center"
              style={{ opacity: 0.45 }}
            />
          )}
          <div
            className="absolute inset-y-0 left-0 w-48 pointer-events-none"
            style={{
              background: `linear-gradient(to right, ${cardBg} 0%, transparent 100%)`,
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
            style={{
              background: `linear-gradient(to top, ${cardBg} 0%, transparent 100%)`,
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `${cardBg}88` }}
          />
        </div>
      </div>
      {characterImage && (
        <div
          className="absolute right-0 md:right-8 bottom-0 pointer-events-none z-20"
          style={{ top: 0 }}
        >
          <Image
            src={characterImage.src}
            alt={characterImage.alt}
            width={characterImage.width}
            height={characterImage.height}
            className="h-full w-auto object-contain object-bottom"
            style={{
              filter: `drop-shadow(0 16px 48px rgba(0,0,0,0.7))`,
            }}
          />
        </div>
      )}
    </div>
  );
}
