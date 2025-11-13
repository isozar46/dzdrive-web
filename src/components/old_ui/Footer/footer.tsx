import { useTranslations } from "next-intl";
import Image from "next/image";

const Footer = () => {
  const t = useTranslations("landing.footer");
  return (
    <div className="w-full bg-second rounded-lg mt-8 mb-5 flex flex-col px-4 md:px-8 items-start justify-center">
      {/* top section */}
      <div className="flex flex-col md:flex-row w-full mb-4 gap-6 md:gap-4">
        {/* right (logo + about) */}
        <div className="w-full md:basis-3/5 flex flex-col items-start md:items-start justify-center py-4 text-start md:text-left">
          <Image src={"/logo.svg"} alt={"logo"} width={200} height={34} />
          <span className="text-bg-card my-4 max-w-full md:max-w-[60%] text-sm text-start">
            {t("about")}
          </span>
        </div>

        {/* middle (resources) */}
        <div className="w-full md:basis-1/5 flex flex-col items-start md:items-start py-4 text-bg-card">
          <span className="text-base font-bold my-2">{t("resources")}</span>
          <nav className="flex flex-col items-start md:items-start">
            <span className="text-xs mt-3 md:mt-4">{t("about_us")}</span>
            <span className="text-xs mt-3 md:mt-4">{t("faq")}</span>
            <span className="text-xs mt-3 md:mt-4">{t("user_guide")}</span>
            <span className="text-xs mt-3 md:mt-4">{t("contact_us")}</span>
          </nav>
        </div>

        {/* left (legal) */}
        <div className="w-full md:basis-1/5 text-bg-card flex flex-col items-start md:items-start py-4">
          <span className="my-2 text-base font-bold">{t("legal_links")}</span>
          <span className="text-xs mt-3 md:mt-4">{t("privacy_policy")}</span>
          <span className="text-xs mt-3 md:mt-4">{t("terms_of_use")}</span>
        </div>
      </div>

      {/* middle line */}
      <span className="w-full border-t border-bg-card my-2"></span>

      {/* bottom section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full py-4 gap-4">
        {/* copyright */}
        <div className="text-bg-card text-sm text-start md:text-left w-full md:w-auto">
          <span>{t("copyright")}</span>
        </div>

        {/* social icons */}
        <div className="flex items-center justify-start md:justify-center space-x-4 w-full md:w-auto">
          <Image
            className="mr-0"
            src={"/Facebook.png"}
            alt={"Facebook"}
            width={24}
            height={24}
            loading="lazy"
          />
          <Image
            className="mr-0"
            src={"/Youtube.png"}
            alt={"Youtube"}
            width={24}
            height={24}
            loading="lazy"
          />
          <Image
            className="mr-0"
            src={"/Linkedin.png"}
            alt={"LinkedIn"}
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
