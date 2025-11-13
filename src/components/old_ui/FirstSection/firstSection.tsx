import Image from "next/image";
import Button from "../Button/button";

import { useTranslations } from "next-intl";

const FirstSection = () => {
  const t = useTranslations("landing.section_one");

  return (
    <div
      className="w-full mt-24 md:mt-60 flex flex-col-reverse md:flex-row items-center md:items-start justify-between px-4 md:px-0"
      id="mainSection"
    >
      {/* right-text */}
      <div className="flex flex-col w-full md:w-[500px] items-start md:items-start text-right md:text-start mt-6 md:mt-0">
        <div className="font-bold text-second">
          <span className="text-xl sm:text-2xl md:text-[1.5rem]">
            {t("title")}
          </span>
        </div>

        <div className="w-full sm:w-[80%] text-2xl sm:text-3xl md:text-4xl font-bold text-main my-2">
          <span>{t("subtitle")}</span>
        </div>

        <div className="text-base sm:text-lg md:text-xl my-4 text-second">
          <span>{t("description")}</span>
        </div>

        <div className="w-full flex justify-start sm:justify-start gap-4 mt-4">
          <Button
            className="hover:bg-second hover:text-bg-card hover:border-second flex rtl:flex-row-reverse items-center justify-center px-2 border-2 font-semibold"
            content={t("video_demo")}
            bgColor={"bg-bg-card"}
            textColor={"text-second"}
            rounded="rounded-md"
            iconStyle="mx-1"
            icon="/play2.png"
            iconHover="/Vector.png"
          />
          <Button
            className="px-4 py-2 hover:bg-main-hover font-semibold rounded-md"
            content={t("free_trial")}
            bgColor={"bg-main"}
            textColor={"text-bg-card"}
          />
        </div>
      </div>

      {/* background-img */}
      <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[500px] h-44 sm:h-60 md:h-[350px] shrink-0">
        <Image
          src="/laptop.png"
          alt="laptop"
          fill
          style={{ objectFit: "contain" }}
          sizes="(max-width: 640px) 200px, (max-width: 1024px) 300px, 500px"
        />
      </div>
    </div>
  );
};

export default FirstSection;
