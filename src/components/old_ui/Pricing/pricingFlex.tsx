import { useTranslations } from "next-intl";
import PricingOptions from "./pricingOptions";

const Pricing = () => {
  const t = useTranslations("landing.pricing.plans");
  const pricingCardList = [
    {
      title: t("professional.name"),
      description_1: t("professional.description"),
      price: t("professional.price"),
      duration: t("professional.duration"),
      description_2: t("professional.description2"),
      options: [
        { label: t("professional.options.manage_schools"), available: true },
        { label: t("professional.options.manage_candidates"), available: true },
        { label: t("professional.options.schedule_exams"), available: true },
        { label: t("professional.options.manage_vehicles"), available: true },
        { label: t("professional.options.manage_finances"), available: true },
        { label: t("professional.options.manage_users"), available: true },
        {
          label: t("professional.options.candidate_accounts"),
          available: true,
        },
      ],
    },
    {
      title: t("basic.name"),
      description_1: t("basic.description"),
      price: t("basic.price"),
      duration: t("basic.duration"),
      description_2: t("basic.description2"),
      options: [
        { label: t("basic.options.manage_schools"), available: true },
        { label: t("basic.options.manage_candidates"), available: true },
        { label: t("basic.options.schedule_exams"), available: true },
        { label: t("basic.options.manage_vehicles"), available: true },
        { label: t("basic.options.manage_finances"), available: true },
        { label: t("basic.options.manage_users"), available: true },
        { label: t("basic.options.candidate_accounts"), available: false },
      ],
    },
    {
      title: t("free_trial.title"),
      description_1: t("free_trial.description_1"),
      price: t("free_trial.price"),
      duration: t("free_trial.duration"),
      description_2: t("free_trial.description_2"),
      options: [
        { label: t("free_trial.options.manage_schools"), available: true },
        { label: t("free_trial.options.manage_candidates"), available: true },
        { label: t("free_trial.options.schedule_exams"), available: true },
        { label: t("free_trial.options.manage_vehicles"), available: true },
        { label: t("free_trial.options.manage_finances"), available: true },
        { label: t("free_trial.options.manage_users"), available: false },
        { label: t("free_trial.options.candidate_accounts"), available: false },
      ],
    },
  ];

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 bg-transparent">
      {pricingCardList.map((option, index) => (
        <div key={index} className="w-full">
          <PricingOptions
            title={option.title}
            description_1={option.description_1}
            price={option.price}
            duration={option.duration}
            description_2={option.description_2}
            options={option.options}
          />
        </div>
      ))}
    </div>
  );
};

export default Pricing;
