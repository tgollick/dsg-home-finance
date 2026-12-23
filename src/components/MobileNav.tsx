"use client";

import { motion } from "framer-motion";
import { LucidePhoneCall } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "Mortgages", href: "/mortgages" },
  { name: "Protection", href: "/protection" },
  { name: "Blogs", href: "/blogs" },
  { name: "About Us", href: "/about" },
  { name: "Privacy Policy", href: "/privacy" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function MobileNav({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1e1e1e]/[0.98] backdrop-blur-md z-[1000] wave-background overflow-y-auto px-6 pt-24 pb-10"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={containerVariants}
    >
      <nav
        aria-label="Mobile navigation"
        className="flex flex-col items-center space-y-6 sm:space-y-7 text-white font-serif w-full max-w-xs"
      >
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <motion.div key={item.href} variants={itemVariants}>
              <Link
                href={item.href}
                onClick={onClose}
                className={`text-3xl sm:text-4xl transition-colors ${
                  isActive
                    ? "font-bold text-[#F49FB7] hover:text-[#f281a4]"
                    : "text-white hover:text-[#F49FB7]"
                }`}
              >
                {item.name}
              </Link>
            </motion.div>
          );
        })}

        <motion.div variants={itemVariants} className="w-full pt-4">
          <Button
            asChild
            className="w-full bg-[#F49FB7] text-white hover:bg-[#f281a4] transition font-sans text-lg font-medium h-12 rounded-full gap-2"
          >
            <Link href="/contact" onClick={onClose}>
              Book a Call
              <LucidePhoneCall className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="pt-2 font-sans">
          <a
            href="tel:+441843292935"
            className="text-sm text-white/75 hover:text-[#F49FB7] transition-colors"
          >
            Or call 01843 292935
          </a>
        </motion.div>
      </nav>
    </motion.div>
  );
}
