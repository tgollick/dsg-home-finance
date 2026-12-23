import React, { ReactNode } from "react";
import Link from "next/link";
import { Button } from "./ui/button";

type Props = {
  route: string;
  icon: ReactNode;
  bgColor: string;
  textColor: string;
  text: string;
  hoverColor: string | null;
};

const CTAButton = (props: Props) => {
  return (
    <Button
      asChild
      className={`${props.bgColor} ${props.textColor} ${props.hoverColor ?? ""} text-sm md:text-base w-full md:w-fit font-sans`}
    >
      <Link href={props.route}>
        {props.text}
        {props.icon}
      </Link>
    </Button>
  );
};

export default CTAButton;
