import { useTranslations } from "next-intl";

const Fourth = () => {
  const t = useTranslations("landing.faq_section")
  return (
    <div className="text-4xl ltr:text-3xl font-bold text-main mt-30 mb-10" id="section4">
      <span>{t('title')}</span>
    </div>
  );
};

export default Fourth;
