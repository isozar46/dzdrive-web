import Image from "next/image";
import Button from "../Button/button";

import { useTranslations } from "next-intl";

const FirstSection = () => {
  const t = useTranslations("landing.section_one");

  return (
    <div
      className="w-full h-[350px] flex mt-60 flex-row-reverse justify-between "
      id="mainSection"
    >
      {/* background-img */}
      <div className="relative w-[500px]  shrink-0">
        <Image src="/laptop.png" alt="laptop" fill={true} objectFit="contain"/>
      </div>
      {/* right-text */}
      <div className=" flex flex-col w-[500px] ">
        <div className="font-bold  text-second">
          <span className="text-[min(20vw,1.5rem)]">{t("title")}</span>
        </div>
        <div className="w-[80%] text-4xl ltr:text-3xl font-bold  text-main my-2">
          <span>{t("subtitle")}</span>
        </div>
        <div className="text-xl my-4 ltr:text-lg text-second">
          <span>{t("description")}</span>
        </div>
        <div className="flex flex-row-reverse justify-end mt-4">
          <Button
            className="hover:bg-second hover:text-bg-card hover:border-second flex rtl:flex-row-reverse items-center justify-center px-2  border-2 font-semibold"
            content={t("video_demo")}
            bgColor={"bg-bg-card"}
            textColor={"text-second"}
            rounded="rounded-md"
            iconStyle="mx-1"
            icon="/play2.png"
            iconHover="/Vector.png"
          />
          <Button
            className="mx-4 px-4 py-2  hover:bg-main-hover font-semibold rounded-md"
            content={t("free_trial")}
            bgColor={"bg-main"}
            textColor={"text-bg-card"}
          />
        </div>
      </div>
    </div>
  );
};

export default FirstSection;
