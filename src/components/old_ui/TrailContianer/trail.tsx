import { useTranslations } from "next-intl";
import Button from "../Button/button";
import Link from "next/link";

const Trail = () => {
  const t = useTranslations("landing.free_trial");
  return (
    <div className="p-6 sm:p-6 bg-main flex flex-col flex-wrap items-center gap-6 mt-15 w-full rounded-lg">
      <div className="">
        <span className="text-4xl ltr:text-3xl text-bg-card font-bold">
          {t("title")}
        </span>
      </div>
      <div className="text-subDarker">
        <span className="text-xl ltr:text-lg">{t("description")}</span>
      </div>
      <div className="">
        <Link href="/register">
          <Button
            content={t("button")}
            bgColor={"bg-second"}
            textColor={"text-bg-card"}
            rounded="rounded-lg"
            py="py-3"
            textSize="ltr:text-xs"
            className="px-10 font-bold hover:bg-subDarker"
          />
        </Link>
      </div>
    </div>
  );
};

export default Trail;
