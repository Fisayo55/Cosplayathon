const WhyCard = ({ image, title, borderColor, id }) => {
  const clipId = `clip-${id}`;
  const gradId = `grad-${id}`;

  const cardPath = `
    M 0,65
    Q 65,65 65,0
    L 255,0
    Q 255,65 320,65
    L 320,415
    Q 255,415 255,480
    L 65,480
    Q 65,415 0,415
    L 0,65
    Z
  `;

  return (
    <div className="relative w-[300px] h-[460px]">
      <svg
        viewBox="0 0 320 480"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={cardPath} />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="40%" stopColor="black" stopOpacity="0" />
            <stop offset="100%" stopColor="black" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <image
          href={image}
          x="0"
          y="0"
          width="320"
          height="480"
          clipPath={`url(#${clipId})`}
          preserveAspectRatio="xMidYMid slice"
        />

        <path d={cardPath} fill={`url(#${gradId})`} />
        <path d={cardPath} fill="none" stroke={borderColor} strokeWidth="6" />
      </svg>

      <div className="absolute bottom-14 left-6 right-6">
        <h3 className="text-white text-center uppercase font-[family-name:var(--font-league-gothic)] text-[34px] leading-tight tracking-wide">
          {title}
        </h3>
      </div>
    </div>
  );
};

const cards = [
  {
    id: 1,
    image: "/Arc-2.jpg",
    title: "Become The Character",
    borderColor: "#52B6D8",
  },
  {
    id: 2,
    image: "/Arc-3.jpg",
    title: "Run Like A Hero",
    borderColor: "#CE2082",
  },
  {
    id: 3,
    image: "/Arc-1.jpg",
    title: "Your Whole Family Belongs Here",
    borderColor: "#EEC230",
  },
];

const WhyCards = () => {
  return (
    <div className="w-full py-20 px-10">
      <h2 className="text-center text-white text-[80px] uppercase font-bold font-[family-name:var(--font-league-gothic)] mb-16 tracking-wide">
        Why Cosplayathon
      </h2>
      <div className="flex justify-center items-center gap-12 flex-wrap">
        {cards.map((card) => (
          <WhyCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};

export default WhyCards;
