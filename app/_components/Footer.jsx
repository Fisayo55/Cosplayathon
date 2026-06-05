import Image from "next/image";
import logo from "../_assests/cosplayathon-logo.png";
import { socialLinks, links, contact } from "@/app/_data/data";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#000000] text-gray-300 text-[12px] lg:text-[13px] px-6 py-10 md:px-10 lg:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
          {/* LEFT — Logo + Info */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Image
              src={logo}
              alt="Cosplayathon logo"
              className="w-[140px] md:w-[180px] lg:w-[200px] h-auto"
            />
            <p className="mt-3 leading-6 font-poppins font-medium">
              October 30–November 1, 2026
              <br />
              NTC San Diego, California
              <br />
              Produced by DJMC Events
            </p>
          </div>

          {/* Divider — mobile only */}
          <div className="w-full border-t border-gray-800 lg:hidden" />

          {/* RIGHT — Contact, Quick Links, Follow Us */}
          <div className="flex flex-col gap-6 lg:gap-0 lg:flex-row lg:items-start lg:gap-16">
            {/* Quick Links + Follow Us — 2 col on mobile */}
            <div className="grid grid-cols-2 gap-8 lg:flex lg:gap-16">
              {/* Quick Links */}
              <div>
                <h2 className="font-medium font-poppins text-white uppercase mb-3">
                  Quick Links
                </h2>
                <ul className="flex flex-col items-start gap-3 uppercase">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-white transition-colors font-poppins font-medium"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Links */}
              <div>
                <h2 className="font-medium text-white font-poppins uppercase mb-3">
                  Follow Us
                </h2>
                <ul className="flex flex-col items-start gap-3">
                  {socialLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-3 hover:text-white transition-colors"
                      >
                        <Image
                          src={link.icon}
                          alt={link.text}
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                        <span className="uppercase font-poppins">
                          {link.text}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Divider — mobile only */}
            <div className="w-full border-t border-gray-800 lg:hidden" />

            {/* Contact */}
            <div>
              <h2 className="font-medium text-white uppercase mb-3 font-poppins">
                Contact
              </h2>
              <ul className="flex flex-col items-start gap-2 font-poppins font-medium">
                {contact.map((item, id) => (
                  <li key={id}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-gray-800 mt-10 lg:mt-14" />

        {/* Bottom Section */}
        <div className="text-center mt-10 lg:mt-12">
          <h2 className="text-[38px] sm:text-[50px] md:text-[60px] lg:text-[70px] leading-tight text-white font-[family-name:var(--font-league-gothic)] max-w-3xl mx-auto lg:max-w-none">
            Three Days.
            <br className="sm:hidden" />
            <span className="text-[#683A8E]"> Every Version of You.</span>
          </h2>

          <p className="mt-6 text-[11px] sm:text-[12px] leading-6 font-poppins font-medium">
            Produced by DJMC Events × Phinixal Production Team |
            cosplayathon.com
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
