"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "Mortgages", href: "/mortgages" },
  { name: "Protection", href: "/protection" },
  { name: "About Us", href: "/about" },
  { name: "Privacy Policy", href: "/privacy" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function MobileNav({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1e1e1e] bg-opacity-[0.98] z-[1000] wave-background"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={containerVariants}
    >
      <nav
        aria-label="Mobile navigation"
        className="flex flex-col items-center space-y-10 text-white font-serif"
      >
        {menuItems.map((item) => {
          const activeClass =
            pathname === item.href
              ? " font-bold text-[#F49FB7] hover:text-[#f281a4]"
              : "";

          return (
            <motion.div key={item.href} variants={itemVariants}>
              <Link
                href={item.href}
                onClick={onClose}
                className={`text-4xl hover:text-gray-200 transition-colors${activeClass}`}
              >
                {item.name}
              </Link>
            </motion.div>
          );
        })}
        <motion.div variants={itemVariants}>
          <Button
            asChild
            className="w-auto bg-[#F49FB7] text-white hover:bg-[#f281a4] transition text-4xl px-10 py-8 gap-4 rounded-full"
          >
            <Link href="/contact" onClick={onClose}>
              Book a Call
            </Link>
          </Button>
        </motion.div>
      </nav>
    </motion.div>
  );
}
