// import Image from "next/image";
// import Marquee from "./Marquee";

// const items = [
//   "DJMC Events",
//   "The Vision",
//   "Mark Christopher Jones",
//   "Phinixal Production",
//   "About Cosplayathon",
//   "Three – Day Arc",
// ];
// const Hero = ({ src, alt = "hero", title, badges = [] }) => {
//   return (
//     <div className="relative w-full">
//       <Image src={src} alt={alt} className="w-full h-[480px] object-cover" />

//       <div className="absolute inset-0 bg-[#683A8E] opacity-60" />

//       <div className="absolute inset-0 flex items-center justify-center">
//         <div className="text-center flex flex-col items-center gap-3">
//           {badges.length > 0 && (
//             <div className="flex flex-wrap items-center justify-center gap-2">
//               {badges.map((badge, index) => (
//                 <div
//                   key={index}
//                   className="text-white text-xs uppercase tracking-widest border border-white px-4 py-1 rounded-full"
//                 >
//                   • {badge} •
//                 </div>
//               ))}
//             </div>
//           )}

//           <h2 className="font-[family-name:var(--font-league-gothic)] text-[80px] md:text-[110px] font-bold text-white leading-none tracking-wide uppercase">
//             {title}
//           </h2>

//           <div className="flex items-center gap-3 mt-2">
//             <div className="w-16 border-t border-white opacity-50" />
//             <div className="w-3 h-3 bg-white rotate-45" />
//             <div className="w-16 border-t border-white opacity-50" />
//           </div>
//         </div>
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 z-10">
//         <div className="h-10 bg-gradient-to-b from-transparent to-black" />
//         <Marquee items={items} speed={30} variant="purple" />
//       </div>
//     </div>
//   );
// };

// export default Hero;

import Image from "next/image";
import Marquee from "./Marquee";

const items = [
  "DJMC Events",
  "The Vision",
  "Mark Christopher Jones",
  "Phinixal Production",
  "About Cosplayathon",
  "Three – Day Arc",
];

const Hero = ({
  src,
  alt = "hero",
  title,
  titleImage,
  subtitle,
  badges = [],
}) => {
  return (
    <div className="relative w-full">
      <Image src={src} alt={alt} className="w-full h-[480px] object-cover" />

      <div className="absolute inset-0 bg-[#683A8E] opacity-60" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-3">
          {badges.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className="text-white text-xs uppercase tracking-widest border border-white px-4 py-1 rounded-full"
                >
                  • {badge} •
                </div>
              ))}
            </div>
          )}

          {/* Title — image or text */}
          {titleImage ? (
            <Image
              src={titleImage}
              alt={alt}
              height={300}
              width={300}
              className="w-[clamp(160px,40vw,300px)] h-auto object-contain"
            />
          ) : (
            <h2 className="font-[family-name:var(--font-league-gothic)] text-[80px] md:text-[110px] font-bold text-white leading-none tracking-wide uppercase">
              {title}
            </h2>
          )}

          {/* Subtitle */}
          {subtitle && (
            <p className="text-white font-medium text-[40px] font-[family-name:var(--font-league-gothic)] tracking-wide max-w-md px-4">
              {subtitle}
            </p>
          )}

          <div className="flex items-center gap-3 mt-2">
            <div className="w-16 border-t border-white opacity-50" />
            <div className="w-3 h-3 bg-white rotate-45" />
            <div className="w-16 border-t border-white opacity-50" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="h-10 bg-gradient-to-b from-transparent to-black" />
        <Marquee items={items} speed={30} variant="purple" />
      </div>
    </div>
  );
};

export default Hero;
