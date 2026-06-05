// Slider
import hero1 from "../app/_assests/Hero-image-1.png";
import hero2 from "../app/_assests/Hero-image-2.png";
import hero3 from "../app/_assests/Hero-image-3.png";

// details
import image1 from "../app/_assests/Group 59.webp";
import image2 from "../app/_assests/Group 58.webp";
import image3 from "../app/_assests/Group 60.webp";
import image4 from "../app/_assests/Group 61.webp";

// Threedays
import Day1 from "@/app/_assests/home/Day1.png";
import Day2 from "@/app/_assests/home/Day2.png";
import Day3 from "@/app/_assests/home/Day3.png";

export const slider = [
  {
    image: hero1,
    text: "Embrace Your Edge",
    date: "Thursday, October 30 | The Nexus — Villain Era",
  },
  {
    image: hero3,
    text: "Rise Up",
    date: "Friday, October 31 | The Awakening — Hero Arc | Race Day",
  },
  {
    image: hero2,
    text: "Level Up",
    date: "Saturday, November 1 | The Odyssey — Evolution",
  },
];

export const details = [
  {
    text: "ANIME & TUNES REALM",
    subText:
      "From Naruto to Dragon Ball Z to the largest K-Pop zone in Southern California. Classic cartoons meet modern anime in a 300-foot immersive world that spans every generation of animation.",
    img: image1,
  },
  {
    text: "GAMING REALM",
    subText:
      "Tournament play. FIFA. Fortnite. Mortal Kombat. Call of Duty. Four Gaming Citadels, live bracket competition, and the CosGaming Finals on the main stage. Gamers, this realm was built for you.",
    img: image2,
  },
  {
    text: "Comic Book Realm",
    subText:
      "Step inside a living comic book panel. Superman's gate. Villain enclaves. Hero territory. Versus battles broadcast to the main stage. The most iconic characters in comics, all in one room.",
    img: image3,
  },
  {
    text: "Movie Realm",
    subText:
      "Avatar. Star Wars. Stranger Things. Squid Game. Step into the worlds of the most iconic films and series ever made. On Odyssey Day, we add a trailer reel of what's coming next.",
    img: image4,
  },
];

export const threeDaysData = [
  {
    id: 1,
    label: "DAY 1",
    tagline: "Embrace Your Edge",
    subtitle: "The Nexus — Villain Era",
    description:
      "Every great story has a villain. Every villain has a story. Own yours. Day 1 of Cosplayathon is your permission slip to step into the character that represents your struggle, your edge, your unapologetic power. Villain-themed realms. Dark-side energy. Gates open at noon.",
    image: Day1,
    imageAlt: "Day 1 villain character",
    imageSide: "right",
    orbColor: "rgba(238, 194, 48, 1)",
    accentColor: "#EEC230",
  },
  {
    id: 2,
    label: "DAY 2",
    tagline: "Rise Up",
    subtitle: "The Awakening — Hero Arc",
    description:
      "The race begins before the sun is fully up on Halloween morning. Cosplay characters line your course. When you cross the finish line, the Hero Arc begins. Realms flip to hero mode. Every panel, every battle, every moment of Day 2 is built around the version of you that overcame. This Awakening.",
    image: Day2,
    imageAlt: "Day 2 hero character",
    imageSide: "left",
    orbColor: "rgba(175, 110, 240, 1)",
    accentColor: "#AF6EF0",
  },
  {
    id: 3,
    label: "DAY 3",
    tagline: "Level Up",
    subtitle: "The Odyssey — Evolution",
    description:
      "Where have you been? Where are you going? The Odyssey is about evolution — of characters, of stories, and of you. Day 3 features gospel programming, evolution-era versus battles, the Christmas Tree Auction, and the full weight of a journey completed. Come as you are. Leave transformed.",
    image: Day3,
    imageAlt: "Day 3 evolution character",
    imageSide: "right",
    orbColor: "rgba(206, 32, 130, 1)",
    accentColor: "#CE2082",
  },
];
