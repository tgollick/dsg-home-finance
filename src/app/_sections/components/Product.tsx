import { Card } from "@/components/ui/card";
import Image, { type StaticImageData } from "next/image";

type Props = {
  title: string;
  img: StaticImageData;
  content: string;
  alt: string;
};

const Product = (props: Props) => {
  return (
    <Card className="w-full h-full overflow-hidden transition-shadow hover:shadow-md bg-white border-gray-200 text-black flex flex-col">
      <div className="flex flex-col flex-1">
        <div className="relative w-full aspect-[16/10] shrink-0 overflow-hidden">
          <Image
            src={props.img}
            alt={props.alt}
            className="object-cover w-full h-full"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="flex flex-col justify-between p-5 sm:p-6 flex-1">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif leading-tight">
              {props.title}
            </h3>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed">
              {props.content}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Product;
