import deadpool from "@/app/_assests/festivals/Deadpool.png";
import goku from "@/app/_assests/festivals/Goku.png";
import scorpion from "@/app/_assests/festivals/Scorpion.png";
import wolverine from "@/app/_assests/festivals/Wolverine.png";
import anime from "@/app/_assests/festivals/anime.png";
import justiceleague from "@/app/_assests/festivals/Justiceleague.png";
import mortalKombat from "@/app/_assests/festivals/Mortal kombat.png";
import xmen from "@/app/_assests/festivals/xmen.png";
import realm1 from "@/app/_assests/festivals/realm1.jpg";
import realm2 from "@/app/_assests/festivals/realm2.jpg";
import realm3 from "@/app/_assests/festivals/realm3.jpg";
import realm4 from "@/app/_assests/festivals/realm4.jpg";

//zone

import zone1 from "@/app/_assests/festivals/zone-1.jpg";
import zone2 from "@/app/_assests/festivals/zone-2.jpg";
import zone3 from "@/app/_assests/festivals/zone-3.jpg";
import zone4 from "@/app/_assests/festivals/zone-4.jpg";

export const stats = [
  { value: "4", label: "Fandom Realms" },
  { value: "300FT", label: "Per Realm" },
  { value: "50FT", label: "Haunted House" },
  { value: "4", label: "Game Citadels" },
  { value: "3", label: "Mini Theaters" },
  { value: "1", label: "Neo Soul Bar" },
];

export const realms = [
  {
    id: 1,
    realmNumber: "REALM 1",
    title: "COMIC BOOK REALM",
    cardBg: "#683A8E",
    description:
      "The flagship realm. Step inside a living comic book panel. The entry gate is framed by Superman himself. Inside, hero territory faces off against villain territory across 300 feet of immersive comic book universe. The Street of Legends traces comic book history from the Golden Age to today. The What If Display offers original Cosplayathon crossover merchandise that changes every day and is never restocked. Versus battles in the boxing ring. Trivia. Archery. Photo booths. The Save the City challenge. This realm never stops.",
    characterImage: {
      src: deadpool,
      alt: "Deadpool",
      width: 420,
      height: 560,
    },
    bgImage: {
      src: realm2,
      alt: "Comic book panel background",
    },
    groupImage: {
      src: justiceleague,
      alt: "Justice League characters",
      width: 300,
      height: 120,
    },
  },
  {
    id: 2,
    realmNumber: "REALM 2",
    title: "ANIME & TUNES REALM",
    cardBg: "#52B6D8",
    description:
      "From the Hidden Leaf Village to the Soul Society to K-Pop, The Anime & Tunes Realm spans every generation of animation — Japanese anime, Western cartoons, and the global cultural shift that anime created. Cosplay challenge stations. The Ramen booth. And a Versus boxing ring for the greatest anime rivalries ever drawn.",
    characterImage: {
      src: goku,
      alt: "Goku",
      width: 420,
      height: 560,
    },
    bgImage: {
      src: realm3,
      alt: "Anime world background",
    },
    groupImage: {
      src: anime,
      alt: "Anime characters group",
      width: 300,
      height: 120,
    },
  },
  {
    id: 3,
    realmNumber: "REALM 3",
    title: "GAMING REALM",
    cardBg: "#CE2082",
    description:
      "Lit for competition, not wandering. The Gaming Realm is organized around four corner Gaming Citadels, each running a major tournament. Between tournaments, all stations are open for free play. The Gaming Realm does not participate in cross-realm panels. Its main-stage moment is Cosplaying Finals at 5:30 PM daily — a multi-game tournament finale broadcast to the entire festival.",
    characterImage: {
      src: scorpion,
      alt: "Scorpion from Mortal Kombat",
      width: 420,
      height: 560,
    },
    bgImage: {
      src: realm1,
      alt: "Gaming realm background",
    },
    groupImage: {
      src: mortalKombat,
      alt: "Gaming characters group",
      width: 300,
      height: 120,
    },
  },
  {
    id: 4,
    realmNumber: "REALM 4",
    title: "MOVIE REALM",
    cardBg: "#EEC230",
    description:
      "This is not a screening room. This is the inside of your favorite movie. The Movie Realm brings the most culturally significant films and series of recent years to life through cosplay, characters, themed environments, and live programming. The OS Trailer Display runs a curated reel of iconic past, present, and upcoming releases throughout the day.",
    characterImage: {
      src: wolverine,
      alt: "Wolverine",
      width: 320,
      height: 460,
    },
    bgImage: {
      src: realm4,
      alt: "Movie realm background",
    },
    groupImage: {
      src: xmen,
      alt: "Movie characters group",
      width: 300,
      height: 120,
    },
  },
];

export const zones = [
  {
    id: "haunted-zone",
    label: "HAUNTED ZONE",
    title: "HORROR LIVES HERE",
    image: zone1,
    description:
      "The Haunted Zone covers the full spectrum of Halloween horror — Scream, Nightmare on Elm Street, Friday the 13th, Pennywise, SAW, The Ring, Chucky, The Conjuring, Michael Myers, Ghostbusters, Scooby-Doo, Hotel Transylvania, M3GAN 2.0, and more.",
    footnote: "Villain-ero Versus battles run here on Day 1.",
    activities: [
      "50-ft Actor-Staffed Haunted House",
      "Pumpkin Bowling",
      "Zombie Headshot Carnival",
      "Witch Hat Ring Toss",
      "Loki Illusion Maze",
      "Horror Classic Cinema",
      "Harley's Hammer Smash",
      "Skeleton Assembly Race",
    ],
    accent: "#52B6D8",
  },
  {
    id: "family-zone",
    label: "FAMILY ZONE",
    title: "EVERY FAMILY IN SAN DIEGO BELONGS HERE",
    image: zone2,
    description:
      "The Family Zone is a dedicated space for children and families — no fandom enclaves, no competitive pressure, just entertainment, safety, and play. It's calm where the rest of the festival is electric. It's the place families come back to.",
    footnote:
      "Designed for strollers. Safe, structured, and endlessly replayable.",
    activities: [
      "3 Simultaneous Mini Movie Theaters",
      "Face Painting",
      "Hero vs. Villain Relay Race",
      "Stroller-Friendly Layout",
      "Superhero Academy",
      "Ring Toss",
      "Cotton Candy",
    ],
    accent: "#EEC230",
  },
  {
    id: "neo-soul-bar",
    label: "NEO SOUL BAR",
    title: "A FULLY DIFFERENT WORLD",
    image: zone3,
    description:
      "The back bar is a fully different world. Neo Soul and R&B only. Live artists, spoken word poets, and musicians perform throughout the day. A barbecue pit serves the best food at the festival. Body paint booths. The Neo Soul Bar specifically honors Black culture, Black artistry, and Black audiences — while being open and welcoming to every attendee who wants to experience it.",
    footnote: "Honoring Black culture, Black artistry, and Black audiences.",
    activities: [
      "Neo Soul & R&B Only",
      "Spoken Word Poets",
      "BBQ Pit",
      "Live Artists All Day",
      "Live Musicians",
      "Body Paint Booths",
    ],
    accent: "#CE2082",
  },
  {
    id: "main-stage",
    label: "MAIN STAGE",
    title: "THE COMMAND CENTER",
    image: zone4,
    description:
      "The command center of the whole event. Every major moment broadcasts here — CosParade launch, CosQuest countdown, Versus battle results, CosGaming Finals, panel highlights, gospel programming on Day 3. The Main Stage is where the whole festival breathes together.",
    footnote:
      "Every realm, every zone, one stage. This is where the festival's heartbeat lives.",
    activities: [
      "CosParade Launch",
      "Versus Battle Broadcasts",
      "Panel Highlights",
      "CosQuest Countdown",
      "CosGaming Finals",
      "Gospel Programming — Day 3",
    ],
    accent: "#9747FF",
  },
];
