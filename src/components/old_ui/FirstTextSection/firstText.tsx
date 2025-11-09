import { useTranslations } from "next-intl";

const FirstText = () => {

  const t = useTranslations('landing.section_two')
  return (
    <div className="w-full mt-30" id="section1">
      <div className="w-full my-5 text-center font-semibold text-4xl text-main">
        <span>{t('subtitle')}</span>
      </div>
      <div className="w-full text-center text-xl font-semibold text-subT">
        <span>
        {t('title')}
        </span>
      </div>
    </div>
  );
};

export default FirstText;
