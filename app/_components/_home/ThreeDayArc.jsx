import superhero from "../../_assests/home/superhero.png";
import gamepad from "../../_assests/home/Gamepad.png";
import festival from "../../_assests/home/Festival-outfit.png";
// import decoration from "../../_assests/home/decoration.png";
import skateboard from "../../_assests/home/skateboard.png";
import Image from "next/image";
import ThreeDaysSection from "./DayCircle";

const ThreeDayArc = () => {
  return (
    <div>
      <section className="relative w-full overflow-hidden py-16 text-white">
        <p className=" text-[70px] font-medium font-[family-name:var(--font-league-gothic)] tracking-wide text-center uppercase mb-2">
          The Three-Day Arc
        </p>
        <div className="relative max-w-[1200px] mx-auto">
          {/* 🎉 MULTIPLE DECORATIONS */}
          {/* <div className="absolute top-10 left-0 flex gap-4 md:gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-[60px] md:w-[90px]">
              <Image src={decoration} alt="" />
              </div>
          ))}
        </div> */}
          <div className="flex font-[family-name:var(--font-league-gothic)] flex-col items-center uppercase">
            {/* 🔥 Curved Text */}
            <div className="w-full">
              <svg viewBox="0 0 1000 200" className="w-full">
                <path
                  id="curve"
                  d="M 100 150 Q 500 20 900 150"
                  fill="transparent"
                />
                <text
                  fill="white"
                  fontSize="80"
                  letterSpacing="8"
                  textAnchor="middle"
                >
                  <textPath href="#curve" startOffset="50%">
                    NOT YOUR REGULAR
                  </textPath>
                </text>
              </svg>
            </div>
            <div className="relative inline-block mt-[-2rem]">
              {/* TEXT */}
              <div
                style={{
                  fontSize: "clamp(6rem, 20vw, 18rem)",
                  lineHeight: "0.75",
                  letterSpacing: "-0.02em",
                  transform: "scaleY(1.35)",
                }}
              >
                FESTIVAL
              </div>
              <div
                className="absolute"
                style={{
                  left: "2%",
                  bottom: "5%",
                  width: "clamp(70px, 7vw, 120px)",
                }}
              >
                <Image src={skateboard} alt="Skateboarder" />
              </div>
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  top: "5%",
                  width: "clamp(80px, 8vw, 140px)",
                }}
              >
                <Image src={gamepad} alt="Gamepad" />
              </div>
              <div
                className="absolute -translate-x-1/2"
                style={{
                  left: "73%",
                  bottom: "-30%",
                  width: "clamp(100px, 10vw, 180px)",
                }}
              >
                <Image src={superhero} alt="Superhero" />
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 right-[-3%] h-full flex items-end pointer-events-none"
          style={{
            width: "clamp(220px, 26vw, 420px)",
          }}
        >
          <Image
            src={festival}
            alt="Character"
            className="h-full w-auto object-contain scale-[1.15]"
            priority
          />
        </div>
      </section>
      <ThreeDaysSection />
    </div>
  );
};

export default ThreeDayArc;
