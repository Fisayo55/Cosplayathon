import Card from "./RealmCard";
import { realms } from "@/app/_data/festivaldata";

const RealmSection = () => {
  return (
    <section className="px-8 md:px-16 lg:px-24 py-20">
      <div className="flex flex-col gap-32">
        {realms.map((realm) => (
          <Card
            key={realm.id}
            realmNumber={realm.realmNumber}
            title={realm.title}
            description={realm.description}
            accentHex={realm.accentHex}
            cardBg={realm.cardBg}
            characterImage={realm.characterImage}
            bgImage={realm.bgImage}
            groupImage={realm.groupImage}
          />
        ))}
      </div>
    </section>
  );
};
export default RealmSection;
