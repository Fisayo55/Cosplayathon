"use client";

import Image from "next/image";

import hero from "../../_svg/Hero.svg";
import CosplayBanner from "./CosplayBanner";

const DressUp = () => {
  return (
    <div>
      <div className="flex justify-center items-center">
        <Image src={hero} alt="hero" className="w-full" />
      </div>

      <CosplayBanner />
    </div>
  );
};

export default DressUp;

// import topLeft from "../../_assests/race/top-left.png";
// import topRight from "../../_assests/race/top-right.png";
// import bottomLeft from "../../_assests/race/bottom-left.png";
// import bottomRight from "../../_assests/race/bottom-right.png";

// const images = [
//   { src: topLeft, alt: "Top left" },
//   { src: topRight, alt: "Top right" },
//   { src: bottomLeft, alt: "Bottom left" },
//   { src: bottomRight, alt: "Bottom right" },
// ];
{
  /* <div className="w-full grid grid-cols-2 gap-2 sm:gap-4 p-2 sm:p-4">
  {images.map((img, i) => (
    <div
      key={i}
      className="relative w-full h-[200px] sm:h-[280px] md:h-[360px]"
    >
      <Image src={img.src} alt={img.alt} fill className="object-contain" />
    </div>
  ))}
</div>; */
}
