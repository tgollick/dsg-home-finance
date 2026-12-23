"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Home,
  LucideAlertTriangle,
  LucideHeart,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import CTAButton from "@/components/CTAButton";

const products = [
  {
    title: "Life Insurance",
    icon: <LucideHeart size={28} fill={"#F49FB7"} strokeWidth={0} className="shrink-0" />,
    description:
      "Pays out a lump sum if you pass away during your mortgage term.",
    forWho: "Essential if you have dependents relying on your income.",
    cost: "£28 per month",
  },
  {
    title: "Critical Illness Cover",
    icon: <LucideAlertTriangle size={28} fill={"#F49FB7"} strokeWidth={0} className="shrink-0" />,
    description:
      "Provides a tax-free lump sum if diagnosed with a qualifying critical illness, helping cover medical expenses and lifestyle adjustments.",
    forWho:
      "Recommended for those with a family history of serious illnesses who want extra financial security.",
    cost: "£30 per month",
  },
  {
    title: "Income Protection",
    icon: <DollarSign size={28} fill={"#F49FB7"} strokeWidth={0} className="shrink-0" />,
    description:
      "Replaces a portion of your income if you're unable to work due to illness or injury.",
    forWho:
      "Ideal for individuals who rely on their monthly earnings to meet day-to-day expenses.",
    cost: "£25 per month",
  },
  {
    title: "Mortgage Insurance",
    icon: <Home size={28} fill={"#F49FB7"} strokeWidth={0} className="shrink-0" />,
    description:
      "Ensures your mortgage repayments are covered in the event of unexpected job loss or health issues.",
    forWho:
      "Great for homeowners looking to safeguard their property investments amidst unforeseen circumstances.",
    cost: "£32 per month",
  },
];

const ProductCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="p-0 lg:px-10">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: true,
          }),
        ]}
      >
        <CarouselContent>
          {products.map((product, index) => (
            <CarouselItem key={index}>
              <Card className="border-gray-200 overflow-hidden transition-shadow hover:shadow-md text-black bg-white font-sans flex flex-col items-end w-full">
                <CardContent className="w-full p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2.5 w-full">
                    {product.icon}
                    <h3 className="text-2xl lg:text-3xl font-serif w-full leading-tight">
                      {product.title}
                    </h3>
                  </div>

                  <div className="space-y-2.5 text-sm lg:text-base leading-relaxed">
                    <div>
                      <span className="font-semibold">What is it: </span>
                      {product.description}
                    </div>
                    <div>
                      <span className="font-semibold">Who it&apos;s for: </span>
                      {product.forWho}
                    </div>
                  </div>

                  <div className="w-full flex flex-col sm:flex-row gap-3 sm:items-center justify-between text-sm lg:text-base pt-2 border-t border-gray-100">
                    <div>
                      <span className="font-semibold">Average Cost: </span>
                      {product.cost}
                    </div>

                    <CTAButton
                      route={"/contact"}
                      text={"Find out more"}
                      icon={<ArrowRight className="w-4 h-4 ml-1" />}
                      textColor={"text-[#F49FB7]"}
                      bgColor={"bg-black"}
                      hoverColor={"hover:bg-slate-900"}
                    />
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden lg:block text-black">
          <CarouselPrevious className="bg-white" />
          <CarouselNext className="bg-white" />
        </div>
      </Carousel>

      {/* Mobile / tablet swipe & dot controls */}
      <div className="flex lg:hidden items-center justify-center gap-4 mt-4">
        <button
          type="button"
          aria-label="Previous protection product"
          onClick={() => api?.scrollPrev()}
          className="p-2 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          {products.map((product, idx) => (
            <button
              key={product.title}
              type="button"
              aria-label={`View ${product.title}`}
              onClick={() => api?.scrollTo(idx)}
              className={`h-2 rounded-full transition-all ${
                current === idx ? "w-6 bg-[#F49FB7]" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next protection product"
          onClick={() => api?.scrollNext()}
          className="p-2 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductCarousel;
