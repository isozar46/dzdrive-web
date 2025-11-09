import { useTranslations } from "next-intl";

const SecondText = () => {
  const t = useTranslations("landing.pricing");
  return (
    <div
      className="w-full mt-30 flex flex-col items-center justify-center bg-transparent"
      id="section2"
    >
      <div className="text-4xl ltr:text-3xl text-center font-bold text-main">
        <span>{t("title")}</span>
      </div>
      <div className="text-xl ltr:text-lg text-center font-semibold my-6 text-subT">
        <span>{t("subtitle")}</span>
      </div>
    </div>
  );
};

export default SecondText;
