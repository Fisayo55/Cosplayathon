"use client";

import { useState } from "react";
import Image from "next/image";
import cosquestLogo from "../../_assests/race/logofandom.png";
import treasure from "../../_assests/race/treasure.png";
import CosquestModal from "./CosquestModal";

const FandomRaceBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div
      className="relative w-full px-4 sm:px-2 lg:px-10 py-12"
      style={{ overflowX: "clip" }}
    >
      {/* Card */}
      <div
        className="relative rounded-2xl border border-amber-500 bg-[linear-gradient(157.37deg,rgba(30,30,30,0.8)_36.27%,rgba(104,58,142,0.7)_92.81%)] flex items-center mt-[10%]"
        style={{
          minHeight: "clamp(220px, 35vw, 500px)",
          padding: "clamp(1.25rem, 3vw, 2.5rem)",
        }}
      >
        {/* Content */}
        <div className="relative z-20 flex flex-col w-full">
          {/* Logo — centered */}
          <div
            className="flex justify-center"
            style={{ marginBottom: "clamp(1rem, 3vw, 2.5rem)" }}
          >
            <Image
              src={cosquestLogo}
              alt="CosQuest logo"
              width={220}
              height={80}
              className="object-contain h-auto"
              style={{ width: "clamp(160px, 22vw, 320px)" }}
            />
          </div>

          {/* Text + CTA — left half */}
          <div className="uppercase" style={{ width: "50%" }}>
            <h1
              className="text-white font-medium text-left font-[family-name:var(--font-league-gothic)]"
              style={{
                fontSize: "clamp(1.7rem, 8vw, 6.5rem)",
                lineHeight: 0.95,
                marginBottom: "clamp(0.75rem, 2.5vw, 2rem)",
              }}
            >
              The Inner Realm
              <span className="block text-[#FFC400]">Scavenger Hunt.</span>
            </h1>

            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-xl bg-white uppercase font-medium text-[#000000] transition-colors border-2 border-[#683A8E] font-[family-name:var(--font-league-gothic)] whitespace-nowrap tracking-wider w-fit lg:w-1/2 text-[10px] md:text-[15px] lg:text-[20px] p-1 md:p-2 lg:p-4 hover:bg-white/90"
            >
              Now Open for Registration
            </button>
          </div>
        </div>
      </div>

      {/* Treasure */}
      {/* <div
        className="absolute z-10 pointer-events-none"
        style={{ right: "1%", bottom: "-5%" }}
      >
        <Image
          src={treasure}
          alt="Treasure"
          className="object-contain h-auto"
          style={{ width: "clamp(200px, 40vw, 650px)" }}
        />
      </div> */}

      <div className="absolute z-10 pointer-events-none right-[-1%] bottom-[7%] md:right-[1%] md:bottom-[2%] lg:right-[1%] lg:bottom-[-2%]">
        <Image
          src={treasure}
          alt="Treasure"
          className="object-contain h-auto"
          style={{ width: "clamp(200px, 40vw, 650px)" }}
        />
      </div>

      {/* CoSQuest Modal */}
      <CosquestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default FandomRaceBanner;
