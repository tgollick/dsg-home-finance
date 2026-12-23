"use client";

import { LucideMenu, LucidePhoneCall, LucideX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import DSGLogoWhite from "../../public/DSGGreyLogo.png";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { MobileNav } from "./MobileNav";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Mortgages", href: "/mortgages" },
  { label: "Protection", href: "/protection" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about" },
  { label: "Privacy Policy", href: "/privacy" },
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

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (!showMobileNav) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showMobileNav]);

  // Close mobile menu when route changes
  useEffect(() => {
    setShowMobileNav(false);
  }, [pathname]);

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
        className={`z-[1001] w-full flex items-center justify-center fixed top-0 left-0 right-0 transition-colors duration-300 ${
          hasScrolled && !showMobileNav
            ? "bg-[#1e1e1e]/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <header className="w-full max-w-[1400px] mx-auto flex items-center justify-between font-sans text-white px-4 sm:px-6 py-2 sm:py-2.5">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              aria-label="DSG Home Finance home"
              className="block"
            >
              <Image
                src={DSGLogoWhite}
                alt="DSG Home Finance logo"
                className="w-16 sm:w-20 lg:w-24 h-auto"
                priority
              />
            </Link>
          </motion.div>

          {/* Navigation Links for Desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center lg:gap-8 xl:gap-12 gap-4"
          >
            {navItems.map((item, index) => {
              const activeClass =
                pathname === item.href
                  ? "font-bold text-[#F49FB7] hover:text-[#f281a4]"
                  : "hover:text-white/80 transition-colors";
              return (
                <motion.div
                  key={item.href}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  transition={{ duration: 0.3, delay: index * 0.08 }}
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
            className="lg:hidden cursor-pointer p-2 -mr-1 rounded-md text-white hover:bg-white/10 transition-colors"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setShowMobileNav((prev) => !prev)}
          >
            {showMobileNav ? <LucideX size={28} /> : <LucideMenu size={28} />}
          </motion.button>
        </header>
      </div>
    </>
  );
};

export default NavBar;
