"use client";

import { X } from "lucide-react";
import Image from "next/image";
import cosquestHeader from "../../_assests/race/cosquest.png";

const CosquestModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[480px] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto bg-[linear-gradient(167.94deg,rgba(0,0,0,0.8)_20.21%,rgba(206,32,130,0.8)_85.23%)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Section */}
        <div className="px-6 sm:px-8 pt-8 pb-3 text-center">
          {/* Chapter Label */}
          <p className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem] font-semibold mb-4">
            Festival-Wide · All Three Days
          </p>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white border border-white/30 p-1 rounded transition-colors"
          >
            <X size={14} />
          </button>

          {/* Header Image */}
          <div className="flex justify-center mb-4">
            <Image
              src={cosquestHeader}
              alt="CoSQuest - The Soul Awakening Scavenger Hunt"
              className="w-full max-w-[250px] h-auto object-contain"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mx-6 sm:mx-8 mb-5" />

        {/* Body */}
        <div className="px-6 sm:px-8 space-y-4 mb-6 text-white/90 font-poppins text-[clamp(0.72rem,1.8vw,0.82rem)] leading-relaxed">
          <p>
            CoSQuest is the festival-wide soul awakening scavenger hunt running
            across all three days of the Cosplayathon Fandom Race Series. It is
            the connective tissue between the races and the broader festival —
            and <strong>anyone at the event can play</strong>. You do not need
            to run a race.
          </p>
          <p>
            Throughout the festival grounds, QR-coded Soul Token stations are
            placed at key locations — each one representing a soul DeathSpeed
            has imprisoned inside a Fandom Icon. Open the CRS app, find the
            station, and scan the token. Answer the trivia questions correctly
            to free that soul and score points. The competitive window lasts one
            hour. First to complete all characters wins.
          </p>
        </div>

        {/* Two Column Info Cards */}
        <div className="px-6 sm:px-8 grid grid-cols-2 gap-3 mb-6">
          {/* Who can play */}
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-white font-bold text-[0.7rem] uppercase tracking-widest mb-3 font-poppins">
              Who can play
            </p>
            <ul className="text-white/80 text-[0.65rem] font-poppins space-y-1 leading-relaxed">
              <li>Race runners (free)</li>
              <li>Festival-only attendees</li>
              <li>Walk-in public</li>
              <li>Everyone. All of you.</li>
            </ul>
          </div>

          {/* How to win */}
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-white font-bold text-[0.7rem] uppercase tracking-widest mb-3 font-poppins">
              How to win
            </p>
            <ul className="text-white/80 text-[0.65rem] font-poppins space-y-1 leading-relaxed">
              <li>Scan soul tokens</li>
              <li>Answer trivia correctly</li>
              <li>Complete all characters</li>
              <li>First place in 1-hour window</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mx-6 sm:mx-8 mb-5" />

        {/* Stats */}
        <div className="flex justify-between text-white px-6 sm:px-8 mb-6">
          {[
            { value: "3 Days", label: "Oct 30–Nov 1" },
            { value: "Multiple", label: "Daily Windows" },
            { value: "Top 3", label: "Win Prizes" },
            { value: "Free", label: "With Race Reg" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="font-[family-name:var(--font-league-gothic)] text-[clamp(1.2rem,3vw,1.8rem)] leading-none">
                {stat.value}
              </span>
              <span className="text-white/60 uppercase tracking-widest text-[0.55rem] font-semibold text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mx-6 sm:mx-8 mb-5" />

        {/* CTA Button */}
        <div className="flex justify-center pb-8">
          <button className="font-[family-name:var(--font-league-gothic)] uppercase tracking-[0.1em] text-white border border-white/50 bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-6 py-2 text-[clamp(0.85rem,2vw,1rem)]">
            Register for a Race – CoSQuest Included →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CosquestModal;
