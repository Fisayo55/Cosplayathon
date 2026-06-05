"use client";

import Image from "next/image";
import Tickets from "../../_assests/race/Tickets.png";
import ButtonType2 from "../Reusable/ButtonType2";

const GetYourTickets = () => {
  return (
    <>
      <section className="relative flex flex-col items-center justify-center w-full py-10 sm:py-14 lg:py-16 overflow-hidden px-4">
        {/* Image */}
        <div className="relative w-full max-w-[280px] sm:max-w-[420px] md:max-w-[520px] lg:max-w-[600px] aspect-square mb-8 lg:mb-10">
          <Image
            src={Tickets}
            alt="Get your tickets"
            fill
            className="object-contain"
          />
        </div>

        {/* CTA Button */}
        <ButtonType2> Get your Tickets</ButtonType2>
      </section>
    </>
  );
};

export default GetYourTickets;
