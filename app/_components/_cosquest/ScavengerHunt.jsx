// import Image from "next/image";
// import treasureBox from "../../_assests/race/treasure.png";

// const ScavengerHunt = () => {
//   return (
//     <div className="w-full flex flex-col items-center  py-10 px-4">
//       {/* Title */}
//       <h2 className="font-[family-name:var(--font-league-gothic)] uppercase leading-none text-center mb-8 w-full">
//         <span className="block text-white text-[40px] sm:text-[60px] md:text-[100px] lg:text-[100px]">
//           The Inner Realm
//         </span>
//         <span className="block text-[#FFC400] text-[40px] sm:text-[60px] md:text-[100px] lg:text-[120px]">
//           Scavenger Hunt.
//         </span>
//       </h2>

//       {/* Treasure box */}
//       <Image
//         src={treasureBox}
//         alt="Treasure"
//         className="object-contain h-auto"
//         style={{ width: "clamp(200px, 40vw, 650px)" }}
//       />
//     </div>
//   );
// };

// export default ScavengerHunt;

import Image from "next/image";
import treasureBox from "../../_assests/race/treasure.png";

const ScavengerHunt = () => {
  return (
    <div className="w-full flex flex-col items-center py-8 sm:py-12 px-4">
      {/* Title */}
      <h2 className="font-[family-name:var(--font-league-gothic)] uppercase leading-none text-center mb-6 sm:mb-10 w-full">
        <span className="block text-white text-[40px] sm:text-[70px] md:text-[90px] lg:text-[90px]">
          The Inner Realm
        </span>

        <span className="block text-[#FFC400] text-[40px] sm:text-[70px] md:text-[90px] lg:text-[90px]">
          Scavenger Hunt.
        </span>
      </h2>

      {/* Treasure box */}
      <Image
        src={treasureBox}
        alt="Treasure"
        className="object-contain h-auto"
        style={{ width: "clamp(210px, 45vw, 650px)" }}
      />
    </div>
  );
};

export default ScavengerHunt;
