import {
  LucidePackageSearch,
  Building2,
  TrendingUp,
  Award,
} from "lucide-react";
import CTAButton from "@/components/CTAButton";

const Products = () => {
  // Alternative 1: Statistics cards showing your reach
  const stats = [
    { number: "50+", label: "Lenders", icon: Building2 },
    { number: "10,000+", label: "Products", icon: TrendingUp },
    { number: "100%", label: "Market Coverage", icon: Award },
  ];

  return (
    <div className="w-full flex items-center justify-center bg-[#1e1e1e] border-none">
      <section className="w-full max-w-[1400px] py-14 sm:py-16 lg:py-20 px-5 sm:px-6 flex flex-col items-center text-center md:gap-10 gap-8">
        <div className="w-full max-w-[800px] text-white">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-tight mb-4 sm:mb-6">
            With over 10,000+ Products Available
          </h2>
          <p className="text-sm sm:text-base font-sans text-white/85 leading-relaxed">
            Here at DSG Home Finance, we are whole-of-market Mortgage Advisors.
            We do the mortgage comparisons and find a good deal for you. With
            access to over 50 lenders and thousands of products, you can be
            confident you are getting the right deal for you.
          </p>
        </div>

        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 mb-2 sm:mb-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10"
              >
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#F49FB7] mb-2 sm:mb-3" />
                <div className="text-xl sm:text-3xl font-bold text-white mb-0.5 sm:mb-1">
                  {stat.number}
                </div>
                <div className="text-[11px] sm:text-sm text-white/80 leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <CTAButton
          route={"/mortgages"}
          text={"Find your perfect product"}
          icon={<LucidePackageSearch />}
          textColor={"text-white"}
          bgColor={"bg-[#F49FB7]"}
          hoverColor={"hover:bg-[#f582a2]"}
        />
      </section>
    </div>
  );
};

export default Products;
