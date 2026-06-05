"use client";

import leftCharacter from "../../_assests/race/left-character.png";
import rightCharacter from "../../_assests/race/right-character.png";

const CosplayBanner = () => {
  return (
    <div
      className="relative w-full"
      style={{
        background: "linear-gradient(to right, #2d1b4e, #6B2FA0, #2d1b4e)",
      }}
    >
      <div
        className="w-full bg-white py-2"
        style={{ overflowX: "clip", overflowY: "visible", marginTop: "90px" }}
      >
        <div
          className="flex items-center gap-5 whitespace-nowrap animate-marquee"
          style={{ animationDuration: "18s", overflow: "visible" }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center flex-shrink-0 gap-2 mr-24 sm:mr-32"
              style={{ overflow: "visible", position: "relative" }}
            >
              <span
                style={{
                  position: "relative",
                  width: "160px",
                  height: "40px",
                  overflow: "visible",
                  flexShrink: 0,
                }}
              >
                <img
                  src={leftCharacter.src}
                  alt="Left character"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "160px",
                    height: "180px",
                    objectFit: "contain",
                    objectPosition: "bottom center",
                  }}
                />
              </span>

              <span className="text-[#6B2FA0] font-bold uppercase text-lg sm:text-2xl md:text-3xl font-[family-name:var(--font-league-gothic)] tracking-wide">
                Dress up in your Cosplay .
              </span>

              <span
                style={{
                  position: "relative",
                  width: "160px",
                  height: "40px",
                  overflow: "visible",
                  flexShrink: 0,
                }}
              >
                <img
                  src={rightCharacter.src}
                  alt="Right character"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "160px",
                    height: "180px",
                    objectFit: "contain",
                    objectPosition: "bottom center",
                  }}
                />
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CosplayBanner;
