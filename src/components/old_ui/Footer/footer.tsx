import { useTranslations } from "next-intl";
import Image from "next/image";

const Footer = () => {
  const t = useTranslations("landing.footer");
  return (
    <div className="w-full bg-second rounded-lg mt-30 mb-5 flex flex-col px-8 items-center justify-center">
      {/* top section */}
      <div className="flex  mb-4">
        {/* right */}
        <div className="basis-4/5 flex flex-col justify-center py-2">
          <Image src={"/logo.svg"} alt={"logo"} width={200} height={34} />
          <span className="text-bg-card my-4 max-w-[60%] text-sm ">
            {t("about")}
          </span>
        </div>
        {/* middle */}
        <div className="basis-1/5 flex flex-col   py-4  text-bg-card">
          <span className="text-base font-bold my-2">{t("resources")}</span>
       
          <span className="text-xs mt-4">{t("about_us")}</span>
          <span className="text-xs mt-4">{t("faq")}</span>
          <span className="text-xs mt-4">{t("user_guide")}</span>
          <span className="text-xs mt-4">{t("contact_us")}</span>
        </div>
        {/* left */}
        <div className="basis-1/5 text-bg-card flex flex-col justify-start py-4">
          <span className="my-2 text-base font-bold">{t('legal_links')} </span>
          <span className="text-xs mt-4">{t('privacy_policy')} </span>
          <span className="text-xs mt-4">{t('terms_of_use')} </span>
        </div>
      </div>
      {/* middle line */}
      <span className="w-full border-[1px] border-bg-card rounded-full"></span>
      {/* bottom section */}
      <div className="flex items-center justify-between  w-full py-4">
        {/* right */}
        <div className="text-bg-card text-sm">
          <span>{t("copyright")}</span>
        </div>
        {/* left */}
        <div className="flex items-center justify-center">
          <Image
            className="mr-4"
            src={"/Facebook.png"}
            alt={"logo"}
            width={24}
            height={24}
            loading="lazy"
          />
          <Image
            className="mr-4"
            src={"/Youtube.png"}
            alt={"logo"}
            width={24}
            height={24}
            loading="lazy"
          />
          <Image
            className="mr-4"
            src={"/Linkedin.png"}
            alt={"logo"}
            width={24}
            height={24}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;
