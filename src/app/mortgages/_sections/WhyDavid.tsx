import whyDavid from "../../../../public/david3.webp";
import Image from "next/image";
import StatBox from "../_components/StatBox";
import { LucidePhone } from "lucide-react";
import CTAButton from "@/components/CTAButton";

const stats = [
  {
    value: "500+",
    title: "Happy Clients",
  },
  {
    value: "24/7",
    title: "Support",
  },
  {
    value: "20+",
    title: "Years Experience",
  },
];

const WhyDavid = () => {
  return (
    <div className="border-none w-full flex items-center justify-center bg-white text-black">
      <section className="py-14 sm:py-20 px-5 sm:px-6 w-full max-w-[1400px] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20">
        <div className="w-full">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-tight mb-4">
            Why DSG?
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-700 mb-4 leading-relaxed">
            I&apos;m David, and I&apos;ve spent the last 20 years helping people
            just like you find their perfect mortgage. I believe in keeping
            things simple, being transparent, and always putting your needs
            first.
          </p>
          <p className="text-sm sm:text-base font-sans text-gray-700 mb-8 sm:mb-10 leading-relaxed">
            As your dedicated mortgage broker, I&apos;ll be with you throughout
            your entire journey &ndash; from our first chat to getting your
            keys. I have direct access to exclusive rates from leading lenders,
            but more importantly, I have the experience to know which mortgage
            will work best for your unique situation.
          </p>

          <Image
            src={whyDavid}
            alt="David Gollick owner of DSG Home Finance"
            width={1000}
            height={1000}
            className="w-full max-w-md mx-auto h-auto lg:hidden mb-8 rounded-xl object-cover"
          />

          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 mb-8 sm:mb-10 w-full">
            {stats.map((stat) => (
              <StatBox key={stat.title} {...stat} />
            ))}
          </div>

          <CTAButton
            route={"/contact"}
            text={"Let's Chat About Your Mortgage"}
            icon={<LucidePhone />}
            textColor={"text-white"}
            bgColor={"bg-[#F49FB7]"}
            hoverColor={"hover:bg-[#f17a9c]"}
          />
        </div>

        <Image
          src={whyDavid}
          alt="David Gollick owner of DSG Home Finance"
          width={1000}
          height={1000}
          className="aspect-auto w-[45%] max-w-lg hidden lg:block rounded-xl object-cover shrink-0"
        />
      </section>
    </div>
  );
};

export default WhyDavid;
