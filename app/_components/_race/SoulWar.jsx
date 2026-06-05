import Image from "next/image";
import soulwar from "../../_assests/race/soulwarpeople.png";
import circle from "../../_assests/race/circle.png";
import lightening from "../../_assests/race/lightening.png";
import Crossarm from "./Crossarm";

const SoulWars = () => {
  return (
    <>
      <div
        className="relative w-full max-w-[540px] lg:max-w-[70vw] mx-auto mb-80 lg:mb-110"
        style={{
          overflow: "visible",
        }}
      >
        {/* ── HEADER ── */}
        <div className="mb-23">
          <div className="flex justify-center items-center gap-3 mb-20 lg:mb-40">
            <p className="uppercase tracking-[0.2em] p-10 text-white font-semibold text-[0.7rem] md:text-[0.9rem] lg:text-[1rem]">
              Soul Wars · Choose Your Faction
            </p>
          </div>
        </div>

        {/* ── ATHLETES + CIRCLE + VS ── */}
        <div
          className="relative w-full"
          style={{ overflow: "visible", marginTop: "40px" }}
        >
          {/* Athletes z-30 */}
          <Image
            src={soulwar}
            alt="Two athletes side by side"
            className="w-[98%] block relative z-30 top-30"
          />

          {/* Circle z-10, behind athletes */}
          <div
            className="absolute z-10"
            style={{
              width: "95%",
              height: "155%",
              aspectRatio: "1 / 1",
              top: "-30%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <Image
              src={circle}
              alt="Ornamental circle"
              fill
              style={{ objectFit: "contain" }}
            />
            <div
              style={{
                position: "absolute",
                top: "30%",
                inset: "24%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                overflow: "hidden",
              }}
            >
              <h1
                className="uppercase leading-[0.88] font-[family-name:var(--font-league-gothic)] font-medium tracking-wider
    text-[32px] sm:text-[42px] md:text-[52px] lg:text-[60px] xl:text-[72px]"
                style={{
                  textShadow: "0 2px 24px rgba(0,0,0,1)",
                }}
              >
                <span className="text-white">Your Soul.</span>
                <br />
                <span style={{ color: "#f5c518" }}>Your Side.</span>
              </h1>
              <p className="text-white font-medium text-[7.5px] md:text-[11px] lg:text-[14px]  max-w-[80%] m-0 leading-[1.5] font-poppins">
                Side selection is permanent at registration. DeathSpeed chose
                these two sides deliberately — their conflict generates the most
                psychoanimis energy for him to feed on.
              </p>
            </div>
          </div>

          {/* VS + Lightning z-50 */}
          <div
            className="absolute z-50 flex justify-center items-center bottom-[-8%] left-[50%] -translate-x-1/2
             md:bottom-[-10%]
             lg:bottom-[-7%]"
          >
            <div className="relative flex items-center justify-center">
              <span
                className="relative z-[2] text-white font-black uppercase leading-none font-[family-name:var(--font-league-gothic)]"
                style={{
                  fontSize: "clamp(80px, 25vw, 140px)",
                  textShadow: "0 0 40px rgba(90,30,180,0.7)",
                  letterSpacing: "0.04em",
                }}
              >
                VS
              </span>
              <Image
                src={lightening}
                alt="Lightning bolt"
                className="absolute z-[3] scale-160"
                height={200}
                width={200}
              />
            </div>
          </div>

          <div className="absolute top-80 md:top-100 lg:top-150 w-full left-0">
            <Crossarm />
          </div>
        </div>
      </div>
    </>
  );
};

export default SoulWars;
