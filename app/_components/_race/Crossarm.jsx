import Image from "next/image";
import crossarms from "../../_assests/race/crossarms.png";

const Crossarm = () => {
  return (
    <div className="relative w-full z-99">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 50% at 15% 50%, rgba(202,163,0,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 85% 50%, rgba(160,100,255,0.08) 0%, transparent 70%)",
        }}
      />

      <style>{`
        .crossarm-img-wrap { margin-top: -3px; }
        @media (min-width: 600px) and (max-width: 1199px) {
          .crossarm-img-wrap { margin-top: 20px; }
        }
        @media (min-width: 1200px) {
          .crossarm-img-wrap { margin-top: -30px; }
        }
        .grid-layout {
          grid-template-columns: 1fr 28% 1fr;
          grid-template-rows: auto 1fr;
          column-gap: 0;
        }
        @media (min-width: 768px) {
          .grid-layout { grid-template-columns: 1fr 30% 1fr; }
        }
        @media (min-width: 1024px) {
          .grid-layout { grid-template-columns: 1fr 32% 1fr; }
        }
      `}</style>

      {/* Grid wrapper */}
      <div className="relative w-full grid mx-auto max-w-full lg:max-w-[100vw] xl:max-w-[1400px] gap-y-1 md:gap-y-2 px-2 md:px-6 lg:px-8 grid-layout">
        {/* ── LEFT BANNER ── */}
        <div
          className="flex items-center"
          style={{ gridColumn: "1", gridRow: "1", zIndex: 1 }}
        >
          <div
            className="w-full flex items-center justify-center min-h-9 md:min-h-12 lg:min-h-16 py-1.5 md:py-3 lg:py-4 px-3 md:px-5 lg:px-7 box-border"
            style={{
              background: "#1a1a0a",
              border: "2px solid #FFC400",
              transform: "skewX(-20deg)",
              boxShadow:
                "0 0 18px rgba(255,196,0,0.45), 0 4px 24px rgba(255,196,0,0.2)",
            }}
          >
            <span
              className="font-[family-name:var(--font-league-gothic)] font-medium uppercase leading-none whitespace-nowrap inline-block text-[1.2rem] md:text-[1.4rem] lg:text-[2rem] xl:text-[2.8rem]"
              style={{
                color: "#FFC400",
                letterSpacing: "0.04em",
                transform: "skewX(15deg)",
              }}
            >
              THE SOLARI
            </span>
          </div>
        </div>

        {/* ── CENTER IMAGE ── */}
        <div
          className="crossarm-img-wrap relative w-full"
          style={{
            gridColumn: "2",
            gridRow: "1 / 3",
            aspectRatio: "3 / 5",
            zIndex: 1,
            overflow: "visible",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "-2%",
              width: "105%",
              height: "100%",
            }}
          >
            <Image
              src={crossarms}
              alt="The Solari vs The Infinum — crossed arms"
              fill
              sizes="(max-width: 480px) 90vw, 35vw"
              style={{
                objectFit: "contain",
                objectPosition: "center top",
                filter: "drop-shadow(0 6px 32px rgba(0,0,0,0.9))",
              }}
            />
          </div>
        </div>

        {/* ── RIGHT BANNER ── */}
        <div
          className="flex items-center"
          style={{ gridColumn: "3", gridRow: "1", zIndex: 0 }}
        >
          <div
            className="w-full flex items-center justify-center min-h-9 md:min-h-12 lg:min-h-16 py-1.5 md:py-3 lg:py-4 px-3 md:px-5 lg:px-7 box-border"
            style={{
              background: "#130a1e",
              border: "2px solid #AF6EF0",
              transform: "skewX(20deg)",
              boxShadow:
                "0 0 18px rgba(175,110,240,0.45), 0 4px 24px rgba(175,110,240,0.2)",
            }}
          >
            <span
              className="font-[family-name:var(--font-league-gothic)] font-black uppercase leading-none whitespace-nowrap inline-block text-[1.2rem] md:text-[1.4rem] lg:text-[2rem] xl:text-[2.8rem]"
              style={{
                color: "#AF6EF0",
                letterSpacing: "0.04em",
                transform: "skewX(-20deg)",
              }}
            >
              THE INFINUM
            </span>
          </div>
        </div>

        {/* ── LEFT CARD (Solari) ── */}
        <div
          className="flex w-full h-[165px] md:h-[220px] lg:h-[250px]"
          style={{
            gridColumn: "1",
            gridRow: "2",
            alignSelf: "start",
            zIndex: 1,
          }}
        >
          <div
            className="flex-1  ml-[-5%] rounded-sm overflow-hidden p-1.5 md:p-3 lg:p-4 box-border"
            style={{
              background: "#FFC400",
              zIndex: 2,
            }}
          >
            <p className="font-medium leading-snug italic font-poppins text-white text-[0.6rem] md:text-[0.75rem] lg:text-[0.875rem] mb-1">
              Souls that burn with singular, concentrated conviction.
            </p>
            <p className="leading-relaxed font-poppins text-white text-[0.6rem] md:text-[0.75rem] lg:text-[0.875rem]">
              Intense and focused. The Solari's power is singular — a
              concentrated flame that does not flicker. Purpose over expansion.
              Conviction over crowd.
            </p>
          </div>
        </div>

        {/* ── RIGHT CARD (Infinum) ── */}
        <div
          className="flex w-full h-[165px] md:h-[220px]  lg:h-[250px]"
          style={{
            gridColumn: "3",
            gridRow: "2",
            alignSelf: "start",
            zIndex: 1,
          }}
        >
          <div
            className="flex-1   mr-[-5%] rounded-sm overflow-hidden p-1.5 md:p-3 lg:p-4 box-border"
            style={{
              background: "#AF6EF0",
            }}
          >
            <p className="font-medium leading-snug italic font-poppins text-white text-[0.6rem] md:text-[0.75rem] lg:text-[0.875rem] mb-1">
              Souls whose power is boundless, expanding through connection.
            </p>
            <p className="leading-relaxed font-poppins text-white text-[0.6rem] md:text-[0.75rem] lg:text-[0.875rem]">
              Multiplying through community and connection, the Infinum grows
              stronger with every bond forged. Power scales through others.
              Expansion is your nature.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Crossarm;
