"use client";

import { LucideMenu, LucidePhoneCall, LucideX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import DSGLogoWhite from "../../public/DSGGreyLogo.png";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { MobileNav } from "./MobileNav";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Mortgages", href: "/mortgages" },
  { label: "Protection", href: "/protection" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "About Us", href: "/about" },
];

const navItemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
  hover: { opacity: 0.8 },
  tap: { scale: 0.95 },
};

const NavBar = () => {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showMobileNav && (
          <MobileNav
            key="mobileNav"
            onClose={() => setShowMobileNav(false)}
          />
        )}
      </AnimatePresence>
      <div
        className={`z-[1001] w-full flex items-center justify-center fixed top-0 ${hasScrolled && !showMobileNav ? "bg-[#1e1e1e]/95" : "bg-transparent"} transition-colors duration-300`}
      >
        <header className="w-full max-w-[1400px] mx-auto flex items-center justify-between font-sans text-white px-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" aria-label="DSG Home Finance home">
              <Image
                src={DSGLogoWhite}
                alt="DSG Home Finance logo"
                className="w-20 lg:w-24"
                priority
              />
            </Link>
          </motion.div>

          {/* Navigation Links for Desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center md:gap-16 gap-4 overflow-hidden"
          >
            {navItems.map((item, index) => {
              const activeClass =
                pathname === item.href
                  ? "font-bold text-[#F49FB7] hover:text-[#f281a4]"
                  : "";
              return (
                <motion.div
                  key={item.href}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link href={item.href} className={activeClass}>
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}

            <Button
              asChild
              className="w-full md:w-auto bg-[#F49FB7] text-white hover:bg-[#f281a4] transition text-sm md:text-base"
            >
              <Link href="/contact">
                Book a Call
                <LucidePhoneCall />
              </Link>
            </Button>
          </nav>

          {/* Mobile Menu Icon */}
          <motion.button
            type="button"
            aria-label={showMobileNav ? "Close menu" : "Open menu"}
            aria-expanded={showMobileNav}
            className="lg:hidden cursor-pointer p-2 -mr-2 text-white"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setShowMobileNav((prev) => !prev)}
          >
            {showMobileNav ? <LucideX size={30} /> : <LucideMenu size={30} />}
          </motion.button>
        </header>
      </div>
    </>
  );
};

export default NavBar;
