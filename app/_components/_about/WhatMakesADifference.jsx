"use client";
import { differentiators } from "@/app/_data/aboutdata";
import groupabout from "../../_assests/about/groupabout.png";

const WhatMakesADifference = () => {
  return (
    <section className="w-full overflow-hidden  py-10 px-4 sm:py-12 sm:px-6 md:py-16 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-14 items-stretch">
        {/* Left column */}
        <div className="flex flex-col gap-3 items-center lg:items-start">
          <h2 className="font-[family-name:var(--font-league-gothic)] font-medium text-[44px] sm:text-[56px] md:text-[70px] leading-none text-white uppercase tracking-tight m-0 text-center lg:text-left">
            WHAT MAKES THIS
            <br />
            <span className="text-[#AF6EF0]">DIFFERENT</span>
          </h2>

          <div className="w-16 sm:w-20 h-[3px] bg-gradient-to-r from-[#AF6EF0] to-transparent" />

          <p className="font-[family-name:var(--font-league-gothic)] font-medium text-[44px] sm:text-[56px] md:text-[70px] text-[rgba(100,50,160,0.20)] uppercase leading-none m-0 tracking-wide text-center lg:text-left">
            DJMC
          </p>

          <img
            src={groupabout.src}
            alt="Cosplayathon characters"
            className="w-full h-full"
          />
        </div>

        {/* Right column */}
        <div className="flex flex-col pt-0 lg:pt-1 font-poppins">
          {differentiators.map((item, idx) => (
            <div
              key={item.number}
              className={`grid grid-cols-[32px_1fr] sm:grid-cols-[40px_1fr] gap-3 sm:gap-4 items-start ${
                idx < differentiators.length - 1
                  ? "pb-5 mb-5 sm:pb-7 sm:mb-7 border-b border-[rgba(120,60,180,0.15)]"
                  : ""
              }`}
            >
              <span className="text-xs sm:text-sm font-medium text-[#EEC230] tracking-wider pt-0.5">
                {item.number}
              </span>
              <div className="flex flex-col gap-1 sm:gap-2">
                <p className="text-[#AF6EF0] text-[13px] sm:text-[14px] md:text-[15px] font-bold m-0 tracking-wide">
                  {item.title}
                </p>
                <p className="text-white text-[12px] sm:text-[13px] md:text-[13.5px] leading-6 sm:leading-7 m-0">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatMakesADifference;
