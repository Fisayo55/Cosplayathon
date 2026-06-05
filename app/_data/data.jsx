import instagram from "../_assests/socials/instagram.png";
import tiktok from "../_assests/socials/tiktok.png";
import facebook from "../_assests/socials/facebook.png";
import twitter from "../_assests/socials/x (2).png";
import youtube from "../_assests/socials/youtube.png";
import discord from "../_assests/socials/discord.png";

import card1 from "../_assests/race/card1.png";
import card2 from "../_assests/race/card2.png";
import card3 from "../_assests/race/card3.png";

// Placeholder inner images — replace paths with your actual images
import innerImage1 from "../_assests/race/inner1.png";
import innerImage2 from "../_assests/race/inner2.png";
import innerImage3 from "../_assests/race/inner3.png";

import RaceEventCards from "../_components/_race/MobileRaceCard";

export const links = [
  { text: "Race", href: "/race" },
  { text: "About", href: "/about" },
  { text: "Tickets", href: "/tickets" },
  { text: "Schedule", href: "/schedule" },
  { text: "FAQ", href: "/faq" },
  { text: "Blog", href: "/blog" },
  { text: "Merch", href: "/merch" },
];

export const socialLinks = [
  {
    text: "Instagram",
    href: "https://www.instagram.com/cosplayathon_festival?igsh=MTI4d2J3eTBqeXN1dQ%3D%3D&utm_source=qr",
    icon: instagram,
  },
  {
    text: "TikTok",
    href: "https://www.tiktok.com/@cosplayathon?_r=1&_t=ZT-94qO7en9XfJ",
    icon: tiktok,
  },
  { text: "Facebook", href: "/festival", icon: facebook },
  {
    text: "X",
    href: "https://x.com/cosplayathon?s=21",
    icon: twitter,
  },
  {
    text: "YouTube",
    href: "https://youtube.com/@cosplayathonfestival?si=P_o23qA_J3wETz33",
    icon: youtube,
  },
  {
    text: "Discord",
    href: "https://discord.gg/RnEB2uzs",
    icon: discord,
  },
];

export const contact = [
  "info@",
  "tickets@",
  "sponsor@",
  "sponsor@",
  "vendors@cosplayathon.com",
];

export const eventItems = [
  "Cosplayathon 2026",
  "San Diego CA",
  "OCT 30 - NOV 1",
  "Cosplaython - Fandom Race series",
];

// export const RaceCards = [
//   {
//     id: "1",
//     image: card1,
//     innerImage: innerImage1,
//     imageAlt: "Odyssey 13K What If",
//     chapter: "Chapter Three · Sunday · Nov 1",
//     title: "Odyssey 13K\nWhat If",
//     distance: "13 KM / 8.07 MI",
//     description: "...",

//     position: { top: "4%", left: "0%", width: "55%" },
//     contentPaddingTop: "20%",
//   },
//   {
//     id: "2",
//     image: card2,
//     innerImage: innerImage2,
//     imageAlt: "Soul Wars 5K",
//     chapter: "Chapter One · Saturday · Oct 31",
//     title: "Soul Wars\n5K",
//     distance: "5.01 KM / 3.11 MI",
//     description: "...",

//     position: { top: "40%", right: "1%", width: "55%" },
//     contentPaddingTop: "20%",
//   },
//   {
//     id: "3",
//     image: card3,
//     innerImage: innerImage3,
//     imageAlt: "Deathspeed's Mile",
//     chapter: "Chapter Two · Saturday · Oct 31",
//     title: "Deathspeed's\nMile",
//     distance: "1 MILE · 5 FLAG ZONES",
//     description: "...",
//     // stats: [...],
//     // tags: [...],
//     position: { top: "75%", left: "20%", width: "55%" },
//     contentPaddingTop: "20%",
//   },
// ];

export const RaceCards = [
  {
    id: "1",
    image: card1,
    innerImage: innerImage1,
    innerMobile: { component: RaceEventCards, index: 0 },
    imageAlt: "Odyssey 13K What If",
    chapter: "Chapter Three · Sunday · Nov 1",
    title: "Odyssey 13K\nWhat If",
    distance: "13 KM / 8.07 MI",
    description:
      "No sides — every runner is on the same mission. Journey through three narrative zones — What Was, What Is, and What If — to collectively free the 13 most powerful Anchor Souls in the Soulevore from DeathSpeed's grip once and for all.",
    position: { top: "4%", left: "0%", width: "55%" },
    contentPaddingTop: "20%",
  },
  {
    id: "2",
    image: card2,
    innerImage: innerImage2,
    innerMobile: { component: RaceEventCards, index: 1 },
    imageAlt: "Soul Wars 5K",
    chapter: "Chapter One · Saturday · Oct 31",
    title: "Soul Wars\n5K",
    distance: "5.01 KM / 3.11 MI",
    description:
      "DeathSpeed divided the entire fandom universe into two sides with one promise — the winning side goes free; the losing side stays in his grip forever. Choose The Salon or The Infinium. Run soul tokens. Answer trivia. Awaken the soul's fates token.",
    position: { top: "40%", right: "1%", width: "55%" },
    contentPaddingTop: "20%",
  },
  {
    id: "3",
    image: card3,
    innerImage: innerImage3,
    innerMobile: { component: RaceEventCards, index: 2 },
    imageAlt: "Deathspeed's Mile",
    chapter: "Chapter Two · Saturday · Oct 31",
    title: "Deathspeed's\nMile",
    distance: "1 MILE · 5 FLAG ZONES",
    description:
      "Strap on a five-flag belt and run through fandom zones as DeathSpeed's hunters pursue each flag you carry. Scan corrupted Fandom Icons, answer trivia, free souls from DeathSpeed's grip. Your flags remaining at the finish determine your fate.",
    position: { top: "75%", left: "20%", width: "55%" },
    contentPaddingTop: "20%",
  },
];
