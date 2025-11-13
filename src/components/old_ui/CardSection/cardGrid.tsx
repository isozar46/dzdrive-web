import Card from "./card";
import { useTranslations } from "next-intl";

const CardGrid = () => {
  const t = useTranslations("landing.cards");
  const cardList = [
    {
      gif: "/gif/resource.gif",
      title: t("card1.title"),
      description: t("card1.description"),
    },
    {
      gif: "/gif/upcoming.gif",
      title: t("card2.title"),
      description: t("card2.description"),
    },
    {
      gif: "/gif/vote.gif",
      title: t("card3.title"),
      description: t("card3.description"),
    },
    {
      gif: "/gif/responsive-design.gif",
      title: t("card4.title"),
      description: t("card4.description"),
    },
    {
      gif: "/gif/election.gif",
      title: t("card5.title"),
      description: t("card5.description"),
    },
    {
      gif: "/gif/analytics.gif",
      title: t("card6.title"),
      description: t("card6.description"),
    },
  ];
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2 gap-4 my-5 bg-transparent">
      {cardList.map((card, index) => (
        <Card
          title={card.title}
          description={card.description}
          gif={card.gif}
          key={index}
        />
      ))}
    </div>
  );
};

export default CardGrid;
