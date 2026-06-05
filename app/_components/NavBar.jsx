"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import logo from "../_assests/cosplayathon-logo.png";
import button from "../_assests/Navbutton.png";

const links = [
  { text: "Race", href: "/" },
  { text: "About", href: "/about" },
  { text: "Festival", href: "/festival" },
  { text: "CoSquest", href: "/cosquest" },
  { text: "Schedule", href: "/schedule" },
  { text: "Tickets", href: "/tickets" },
  { text: "Vendor", href: "/vendor" },
  { text: "Blog", href: "/blog" },
  // { text: "Merch", href: "/merch" },
  // { text: "FAQ", href: "/faq" },
];

const NavBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="bg-black/90 backdrop-blur text-white font-semibold uppercase border-b border-white/10 sticky top-0 z-999">
      <div className="flex items-center justify-between px-4 md:px-6 lg:px-10 py-4">
        {/* Logo */}
        <Link href="/race">
          <Image
            src={logo}
            alt="logo"
            width={178}
            height={68}
            className="w-[120px] sm:w-[150px] lg:w-[178px] h-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {links.map((link, id) => (
            <li key={id}>
              <Link
                href={link.href}
                style={{ textDecoration: "none" }}
                className={`tracking-widest text-[11px] transition-colors ${
                  isActive(link.href)
                    ? "text-[#683A8E] font-bold"
                    : "text-white"
                }`}
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <Image
            src={button}
            alt="Navigation button"
            width={150}
            height={60}
            className="cursor-pointer"
          />
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-6 py-6 bg-black border-t border-white/10">
          <ul className="flex flex-col items-center gap-5 w-full">
            {links.map((link, id) => (
              <li key={id} className="w-full text-center">
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{ textDecoration: "none" }}
                  className={`tracking-widest text-sm transition-colors ${
                    isActive(link.href) ? "text-[#683A8E]" : "text-white"
                  }`}
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>

          <div className="w-full flex justify-center">
            <Image
              src={button}
              alt="Navigation button"
              width={140}
              height={50}
              className="cursor-pointer"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
