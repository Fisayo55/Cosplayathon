import Image from "next/image";
import cosquestgroup from "../../_assests/CosquestGroup.png";
const CosquestTreasure = () => {
  return (
    <div className="flex justify-center mt-20">
      <Image
        src={cosquestgroup}
        alt="CosquestGroup"
        className="object-contain h-auto"
        style={{ width: "clamp(220px, 48vw, 700px)" }}
      />
    </div>
  );
};

export default CosquestTreasure;
