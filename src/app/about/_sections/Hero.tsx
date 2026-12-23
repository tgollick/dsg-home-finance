"use client";

import { Button } from "@/components/ui/button";
import { LucidePhone } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import aboutUsDavid from "../../../../public/david1.webp";

const Hero = () => {
  return (
    <div className="relative w-full h-fit bg-[#1e1e1e] flex items-center justify-center">
      <div className="w-full h-full z-0 wave-background absolute opacity-40"></div>
      <div
        className="absolute inset-0 z-0 opacity-25"
        style={{
          backgroundImage: `
            radial-gradient(125% 125% at 50% 10%, #1e1e1e 40%, #ec4899 100%)
          `,
          backgroundSize: "100% 100%",
        }}
      />

      <section className="relative w-full max-w-[1400px] h-full flex items-center justify-center px-5 sm:px-6">
        <div className="w-full mx-auto relative pt-28 pb-24 sm:pt-36 sm:pb-32 md:pt-44 md:pb-40 flex items-center justify-between lg:flex-row flex-col-reverse gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start gap-6 sm:gap-8 text-white text-center lg:text-left max-w-2xl"
          >
            <div className="flex flex-col items-center lg:items-start w-full">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.1] max-w-xl mb-5 sm:mb-8">
                The Story Behind Your Security
              </h1>
              <p className="text-sm sm:text-base font-sans text-white/90 leading-relaxed mb-7 sm:mb-10">
                For two decades, David has guided families through mortgages
                with clarity, not complexity. What began as a one-man mission to
                simplify homebuying is now a trusted, FCA-regulated firm built
                on genuine relationships — where your dreams matter as much as
                your finances. Your mortgage is a long-term commitment.
              </p>

              <Button
                asChild
                className="w-full sm:w-auto h-11 sm:h-10 px-6 bg-[#F49FB7] text-white hover:bg-[#f281a4] transition text-sm md:text-base font-sans"
              >
                <Link href="/contact">
                  Have a Chat with David
                  <LucidePhone />
                </Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[400px] relative"
          >
            <div className="w-full absolute bottom-0 left-0 right-0 p-3 z-20">
              <div className="w-full bg-white/95 backdrop-blur-sm rounded-lg px-4 py-3 flex flex-col shadow-md">
                <p className="text-2xl sm:text-3xl font-serif text-black leading-tight">
                  David Gollick
                </p>
                <p className="font-sans text-sm text-gray-600">
                  DSG&apos;s Principal
                </p>
              </div>
            </div>
            <Image
              src={aboutUsDavid}
              width={1000}
              height={1000}
              alt="David Gollick, Principal of DSG Home Finance"
              className="object-cover rounded-xl w-full h-auto"
              priority
            />
          </motion.div>
        </div>
      </section>
      <div className="custom-shape-divider-bottom-17385957502">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            className="shape-fill"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            className="shape-fill"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="shape-fill"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
