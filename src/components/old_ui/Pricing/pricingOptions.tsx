import Image from "next/image";
import Button from "../Button/button";
import { useTranslations } from "next-intl";

interface Options {
  title: string;
  description_1: string;
  price: string;
  duration: string;
  description_2: string;
  options: {
    label: string;
    available: boolean;
  }[];
}
const PricingOptions: React.FC<Options> = ({
  title,
  description_1,
  price,
  duration,
  description_2,
  options,
}) => {
  const t = useTranslations("landing.pricing");
  return (
    <div className="bg-bg-card rounded-lg shadow-sm basis-1/3  flex flex-col  justify-between p-4">
    <div>
        <h3 className="text-main text-2xl ltr:text-xl font-bold">{title}</h3>
        <p className="text-subT text-[.9rem] ltr:text-[.8rem] ">
          {description_1}
        </p>
        <h2 className="my-2 w-full">
          <span className="text-2xl ltr:text-xl font-semibold ltr:mr-2 rtl:ml-2 text-second">
            {price}
          </span>
          <span className="text-subT text-sm">/{duration}</span>
        </h2>
        <p className="text-subT text-sm mb-1 ltr:text-xs">{description_2}</p>
    </div>
      {options.map((option, index) => (
        <div
          className="w-full flex flex-row-reverse justify-end items-start mt-2 text-second"
          key={index}
        >
          <span className="">{option.label}</span>
          <span className="ltr:mr-2 ml-2 shrink-0">
            {option.available ? (
              <Image src="/yes.png" alt="yes" width={20} height={20} />
            ) : (
              <Image src="/no.png" alt="no" width={20} height={20} />
            )}
          </span>
        </div>
      ))}
      <Button
        content={t("button")}
        className="w-full rounded-md mt-4 py-2 font-semibold text-bg-card hover:bg-main-hover "
        bgColor={"bg-main"}
      />
    </div>
  );
};

export default PricingOptions;
