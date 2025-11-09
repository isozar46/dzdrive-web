import Image from "next/image";

interface Card {
  gif: string; // Can be an icon or an image (including GIFs)
  title: string;
  description: string;
}

export default function Card({ gif, title, description }: Card) {
  return (
    <div className="h-[250px] shadow-xs bg-bg-card flex flex-col items-start justify-center p-4 rounded-md">
      <div className="flex items-center justify-center w-full h-[50%] ">
        <Image
          src={gif}
          alt="icon"
          className=""
          width={100}
          height={100}
          loading="lazy"
          unoptimized
        />
      </div>
      <div className="h-[50%] flex flex-col mt-2">
        <h3 className=" text-xl ltr:text-sm font-bold text-main">{title}</h3>
        <p className="text-sm ltr:text-xs text-subT mt-2">{description}</p>
      </div>
    </div>
  );
}
