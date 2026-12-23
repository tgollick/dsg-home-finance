import { ssrTrpc } from "@/backend/trpc/ssr-caller";
import { LucideMessageCircleQuestion } from "lucide-react";
import { MarqueeDemo } from "./components/Marquee";
import CTAButton from "@/components/CTAButton";

type ReviewType = {
  fullname: string;
  photo: string;
  content: string;
  rating: number;
  date: string;
};

export const revalidate = 86400; // revalidates every 86400 seconds (1 day)

const Testimonials = async () => {
  let reviews: ReviewType[] = [];
  try {
    reviews = await ssrTrpc.analyticsRouter.getReviews();
  } catch (err) {
    console.error("Failed to fetch reviews:", err);
  }

  return (
    <div className="border-none w-full flex items-center justify-center bg-white">
      <section className="relative w-full max-w-[1400px] py-14 sm:py-20 px-5 sm:px-6 flex flex-col items-center gap-8">
        <div className="text-black text-center max-w-2xl">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-tight mb-3 sm:mb-4">
            Testimonials
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-700">
            We believe our results should speak for themselves. Check out
            hundreds of reviews from happy customers.
          </p>
        </div>

        {reviews.length > 0 && (
          <MarqueeDemo
            reviews={reviews}
            googleReviewsUrl="https://www.google.com/search?sca_esv=47cd9fb8f57accb3&biw=1528&bih=834&si=APYL9btvhO6SAb8jF9HqTZMMa7vs_teLnZaEVrJZwRKFIIKjoTIiwRFYjnV_BQgHwzcwYTZqIlee2Wo5RKBDt2XsOU0bCVzxLM7aAMwymDJdeuiv10hLrFPUct6ezpgTVgb_MMrdEPRY&q=DSG+Home+Finance+Reviews&sa=X&ved=2ahUKEwiyubj3_7SLAxUoQ0EAHQOMHUwQ0bkNegQILRAE"
          />
        )}

        <CTAButton
          route={"/contact"}
          text={"Could you be next"}
          icon={<LucideMessageCircleQuestion />}
          textColor={"text-white"}
          bgColor={"bg-[#F49FB7]"}
          hoverColor={"hover:bg-[#f582a2]"}
        />
      </section>
    </div>
  );
};

export default Testimonials;
