import CTAButton from "@/components/CTAButton";

import {
  LucideCalendar,
  LucideCoins,
  LucideHeart,
  LucideHouse,
  LucidePackageSearch,
} from "lucide-react";
import React from "react";

const ProtectionExplained = () => {
  return (
    <div className="bg-white w-full h-full">
      <section className="w-full max-w-[1400px] py-14 sm:py-16 lg:py-20 px-5 sm:px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-10 mx-auto">
        <div className="text-black w-full max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-tight mb-4">
            What Are Protection Products?
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-700 mb-4 leading-relaxed">
            Protection can be confusing. We want to make sure you have full
            understanding of all products offered to you whilst working with DSG
            Home Finance.
          </p>
          <p className="text-sm sm:text-base font-sans text-gray-700 mb-7 sm:mb-8 leading-relaxed">
            Here are some of the core protection products we offer to help keep
            you, your family, and your home secure:
          </p>
          <div className="text-sm sm:text-base font-sans font-bold flex flex-col gap-3.5 mb-8 items-center">
            <p className="flex items-center gap-2">
              <LucideHeart className="w-5 h-5" fill="#F49FB7" /> Family Income
              Benefit
            </p>
            <p className="flex items-center gap-2">
              <LucideCalendar className="w-5 h-5" fill="#F49FB7" /> Life
              Insurance
            </p>
            <p className="flex items-center gap-2">
              <LucideHouse className="w-5 h-5" fill="#F49FB7" /> Critical
              Illness Cover
            </p>
            <p className="flex items-center gap-2">
              <LucideCoins className="w-5 h-5" fill="#F49FB7" /> Income
              Protection
            </p>
            <p className="text-gray-400">
              With many other products to suit your situation...
            </p>
          </div>

          <CTAButton
            route={"/contact"}
            text={"Find Your Perfect Protection Solution"}
            icon={<LucidePackageSearch />}
            textColor={"text-white"}
            bgColor={"bg-[#F49FB7]"}
            hoverColor={"hover:bg-[#f281a4]"}
          />
        </div>
      </section>
    </div>
  );
};

export default ProtectionExplained;
