import Image from "next/image";
import React from "react";
import { details } from "@/app/_data/homedata";

const RealmCard = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white px-6 py-12">
      <div className="flex p-2 items-center gap-2">
        <div className="w-14 h-px bg-[#683A8E]" />
        <span className="text-xs font-bold tracking-widest text-[#683A8E]">
          THE REALMS
        </span>
        <div className="w-14 h-px bg-[#683A8E]" />
      </div>
      <h1 className="text-[70px] font-medium font-[family-name:var(--font-league-gothic)] tracking-wide mb-12 text-center">
        FOUR REALMS. <span className="text-[#AF6EF0]"> ONE FESTIVAL.</span>
      </h1>

      <div className="relative w-full max-w-6xl">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details.map((item, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group"
            >
              <Image
                src={item.img}
                alt={item.text}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 flex items-end  via-transparent to-transparent">
                <div
                  className={`w-full p-3 md:p-4 ${i % 2 !== 0 ? "text-right" : "text-left"}`}
                >
                  <h3 className="text-xl md:text-sm font-semibold leading-tight drop-shadow-lg">
                    {item.text}
                  </h3>
                  <p
                    className={`text-[10px] md:text-xs text-white/80 mt-1 leading-snug line-clamp-3 drop-shadow-md w-[300px] ${i % 2 !== 0 ? "ml-auto" : ""}`}
                  >
                    {item.subText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* CENTER CIRCLE */}
        <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="w-28 h-28 md:w-36 md:h-36 bg-white rounded-full shadow-2xl" />
        </div>
      </div>
    </div>
  );
};
export default RealmCard;
