import { useTranslations } from "next-intl";
import Button from "../Button/button";

const Trail = () => {
  const t = useTranslations("landing.free_trial");
  return (
    <div className="bg-main flex flex-col items-center justify-evenly mt-15 w-full h-[250px] rounded-lg">
      <div className="">
        <span className="text-4xl ltr:text-3xl text-bg-card font-bold" >
          {t("title")}
        </span>
      </div>
      <div className="text-subDarker">
        <span className="text-xl ltr:text-lg">
          {t("description")}
        </span>
      </div>
      <div className="">
        <Button
          content={t('button')}
          bgColor={"bg-second"}
          textColor={"text-bg-card"}
          rounded="rounded-lg"
          py="py-3"
          textSize = "ltr:text-xs"
          className="px-10 font-bold hover:bg-subDarker"
        />
      </div>
    </div>
  );
};

export default Trail;
