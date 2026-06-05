"use client";
import { useEffect, useRef, useState } from "react";
import { slider } from "@/app/_data/homedata";
import Image from "next/image";

const interval = 3000;

const Heroslider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timeRef = useRef(null);

  const moveSlide = (index) => {
    setCurrentSlide((index + slider.length) % slider.length);
  };

  const startAuto = () => {
    clearInterval(timeRef.current);
    timeRef.current = setInterval(() => {
      setCurrentSlide((curr) => (curr + 1) % slider.length);
    }, interval);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(timeRef.current);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {slider.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.image}
            alt="Hero"
            className="w-full h-full object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/70 to-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-6 md:p-10">
              <h2 className="font-[family-name:var(--font-league-gothic)] text-[100px] font-medium text-white mb-4 leading-tight">
                {slide.text}
              </h2>
              <p className="text-sm md:text-lg text-white/70 mb-6 max-w-xl mx-auto leading-relaxed">
                {slide.date}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition">
                  Get Your Tickets
                </button>
                <button className="text-white border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
                  See the Schedule
                </button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
            {slider.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  moveSlide(i);
                  startAuto();
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentSlide ? "bg-white scale-125" : "bg-white/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Heroslider;
