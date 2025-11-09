import { useTranslations } from "next-intl";

const ThirdText = () => {
  const t = useTranslations('landing.testimonials')
  return (
    <div className="w-full text-center mt-30" id="section3">
      <span className="text-main text-4xl ltr:text-3xl font-semibold">
      {t('title')}
      </span>
    </div>
  );
};

export default ThirdText;
