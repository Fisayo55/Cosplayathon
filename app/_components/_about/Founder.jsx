// import Image from "next/image";
// import Mark from "../../_assests/about/Mark.png";
// import { tags } from "@/app/_data/aboutdata";

// const Founder = () => {
//   return (
//     <section className="py-14 px-6 sm:px-8 lg:px-10">
//       <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
//         {/* IMAGE */}
//         <div className="w-full lg:flex-1 order-1 lg:-mt-14">
//           <Image
//             src={Mark}
//             alt="Profile"
//             width={600}
//             height={700}
//             className="w-full max-w-[420px] sm:max-w-[560px] lg:max-w-none h-auto mx-auto lg:mx-0"
//           />
//         </div>

//         {/* WRITE UP */}
//         <div className="w-full lg:flex-1 order-2 flex flex-col gap-4">
//           <span className="text-white text-[12px] sm:text-[14px] font-medium tracking-[0.25em] uppercase">
//             THE PRODUCER
//           </span>

//           <h2 className="font-[family-name:var(--font-league-gothic)] font-medium text-3xl sm:text-4xl lg:text-5xl text-white uppercase leading-tight tracking-wide m-0">
//             MARK CHRISTOPHER JONES
//           </h2>

//           <p className="text-white text-[12px] sm:text-[13px] font-medium tracking-widest uppercase m-0">
//             CEO, DJMC EVENTS
//           </p>

//           <span className="block w-8 h-[2px] bg-white" />

//           <p className="text-white font-poppins text-[12px] sm:text-[13px] lg:text-[13.5px] leading-relaxed m-0">
//             Cosplayathon is produced by DJMC Events, led by CEO Mark Christopher
//             Jones. The Phinixal Production Team handles all planning, design,
//             and execution. This is a professional-grade production bringing
//             festival-level infrastructure to the world of fandom.
//           </p>

//           <div className="flex flex-wrap gap-2 sm:gap-3 mt-2">
//             {tags.map((tag) => (
//               <span
//                 key={tag.label}
//                 className={`${tag.bg} text-white text-[8px] sm:text-[9px] font-bold tracking-widest uppercase px-3 sm:px-4 py-2`}
//               >
//                 {tag.label}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Founder;

import Image from "next/image";
import Mark from "../../_assests/about/Mark.png";
import { tags } from "@/app/_data/aboutdata";

const Founder = () => {
  return (
    <section className="py-14 px-6 sm:px-8 lg:px-10">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* IMAGE */}
        <div className="w-full lg:flex-1 order-1 lg:-mt-14">
          <Image
            src={Mark}
            alt="Profile"
            width={600}
            height={700}
            className="w-full max-w-[420px] sm:max-w-[560px] lg:max-w-none h-auto mx-auto lg:mx-0"
          />
        </div>

        {/* WRITE UP */}
        <div className="w-full lg:flex-1 order-2 flex flex-col gap-4 items-center text-center lg:items-start lg:text-left">
          <span className="text-white text-[12px] sm:text-[14px] font-medium tracking-[0.25em] uppercase">
            THE PRODUCER
          </span>

          <h2 className="font-[family-name:var(--font-league-gothic)] font-medium text-3xl sm:text-4xl lg:text-5xl text-white uppercase leading-tight tracking-wide m-0">
            MARK CHRISTOPHER JONES
          </h2>

          <p className="text-white text-[12px] sm:text-[13px] font-medium tracking-widest uppercase m-0">
            CEO, DJMC EVENTS
          </p>

          <span className="block w-8 h-[2px] bg-white" />

          <p className="text-white font-poppins text-[12px] sm:text-[13px] lg:text-[13.5px] leading-relaxed m-0">
            Cosplayathon is produced by DJMC Events, led by CEO Mark Christopher
            Jones. The Phinixal Production Team handles all planning, design,
            and execution. This is a professional-grade production bringing
            festival-level infrastructure to the world of fandom.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 mt-2">
            {tags.map((tag) => (
              <span
                key={tag.label}
                className={`${tag.bg} text-white text-[8px] sm:text-[9px] font-bold tracking-widest uppercase px-3 sm:px-4 py-2`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
