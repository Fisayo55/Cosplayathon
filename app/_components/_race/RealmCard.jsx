import deadpool from "@/app/_assests/festivals/Deadpool.png";
import realm2 from "@/app/_assests/festivals/realm2.jpg";
import justiceleague from "@/app/_assests/festivals/Justiceleague.png";
import Image from "next/image";

export default function RealmCard() {
  return (
    <div className="flex justify-center py-24 md:py-36 lg:min-h-screen lg:items-center lg:py-0 lg:mt-[15%]">
      <div
        className="origin-top scale-[0.42] sm:scale-[0.60] md:scale-[0.72] lg:scale-100
                   [margin-bottom:calc((1-0.42)*-700px)]
                   sm:[margin-bottom:calc((1-0.60)*-700px)]
                   md:[margin-bottom:calc((1-0.72)*-700px)]
                   lg:mb-0"
      >
        <div
          className="relative w-full max-w-4xl rounded-3xl"
          style={{
            background: "#9747FF",
            boxShadow:
              "0 0 0 1.5px rgba(192,100,255,0.9), 0 0 15px 4px rgba(168,85,247,0.85), 0 0 40px 10px rgba(168,85,247,0.55), 0 0 80px 20px rgba(168,85,247,0.3), 0 0 140px 40px rgba(168,85,247,0.15), inset 0 0 60px rgba(168,85,247,0.08)",
            minHeight: 420,
          }}
        >
          {/* Superman comic background — right half, faded */}
          <Image
            src={realm2}
            alt=""
            aria-hidden="true"
            className="absolute top-0 right-0 rounded-r-3xl pointer-events-none"
            style={{
              width: "55%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              opacity: 0.25,
              mixBlendMode: "luminosity",
            }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{
              background:
                "linear-gradient(to right, #5b21b6 0%, #5b21b6 35%, rgba(91,33,182,0.85) 50%, rgba(91,33,182,0.3) 70%, transparent 100%)",
              zIndex: 1,
            }}
          />

          {/* Deadpool — top free, bottom clipped at card edge */}
          <div
            className="absolute pointer-events-none"
            style={{
              zIndex: 10,
              left: 0,
              right: 0,
              bottom: 0,
              top: "-300px",
              overflow: "hidden",
            }}
          >
            <Image
              src={deadpool}
              alt="Deadpool"
              className="absolute pointer-events-none select-none"
              style={{
                right: -130,
                bottom: -80,
                width: 750,
                height: 780,
                objectFit: "contain",
                objectPosition: "top center",
                filter:
                  "drop-shadow(-8px 0 32px rgba(124,58,237,0.5)) drop-shadow(0 8px 24px rgba(0,0,0,0.7))",
              }}
            />
          </div>

          {/* Main content */}
          <div
            className="relative z-[5] p-10 flex flex-col"
            style={{ paddingRight: 300, minHeight: 420 }}
          >
            {/* Realm label */}
            <div className="flex items-center gap-3 mb-5 font-poppins">
              <div className="w-7 h-0.5 bg-white opacity-80" />
              <span className="text-white text-xs font-bold tracking-[4px] uppercase opacity-90">
                Realm 1
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-white uppercase leading-none mb-6 font-[family-name:var(--font-league-gothic)]"
              style={{
                fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
                letterSpacing: "0.04em",
              }}
            >
              Comic Book Realm
            </h1>

            {/* Description */}
            <div
              className="text-white text-sm leading-tight mb-7"
              style={{ maxWidth: 500 }}
            >
              <p className="font-poppins">
                The flagship realm. Step inside a living comic book panel. The
                entry gate is framed by Superman himself. Inside, hero territory
                faces off against villain territory across 300 feet of immersive
                comic book universe. The Street of Legends traces comic book
                history from the Golden Age to today. The What If Display offers
                original Cosplayathon crossover merchandise that changes every
                day and is never restocked. Versus battles in the boxing ring.
              </p>
              <p>
                Trivia. Archery. Photo booths. The Save the City challenge.
                <br />
                This realm never stops.
              </p>
            </div>

            {/* Spacer pushes heroes to bottom */}
            <div className="flex-1" />

            {/* Justice League — wider */}
            <div
              style={{
                height: 250,
                width: 500,
                overflow: "hidden",
                clipPath: "inset(0 0 0 0)",
                marginLeft: -50,
                marginBottom: -40,
              }}
            >
              <Image
                src={justiceleague}
                alt="Justice League heroes"
                style={{
                  height: 250,
                  width: 500,
                  objectFit: "contain",
                  objectPosition: "bottom left",
                  filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.7))",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
