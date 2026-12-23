import React from "react";
import { Card } from "@/components/ui/card";

type Props = {
  value: string;
  title: string;
};

const StatBox = (props: Props) => {
  return (
    <Card className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-3 bg-gray-100 text-black p-3.5 sm:p-5 w-full">
      <h3 className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-none">
        {props.value}
      </h3>
      <p className="text-[11px] sm:text-sm lg:text-base font-sans text-gray-700 leading-tight">
        {props.title}
      </p>
    </Card>
  );
};

export default StatBox;
