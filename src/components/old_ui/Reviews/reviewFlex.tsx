import { useTranslations } from "next-intl";
import ReviewCard from "./reviewCard";

const ReviewFlex = () => {
  const t = useTranslations("landing.testimonials");
  const reviews = [
    {
      name: t("reviews.0.name"), // Translated name
      location: t("reviews.0.role"), // Translated location/role
      description: t("reviews.0.review"), // Translated review text
      img: "/woman.png", // Example image path
    },
    {
      name: t("reviews.1.name"),
      location: t("reviews.1.role"),
      description: t("reviews.1.review"),
      img: "/woman.png",
    },
    {
      name: t("reviews.2.name"),
      location: t("reviews.2.role"),
      description: t("reviews.2.review"),
      img: "/woman.png",
    },
  ];

  return (
    <div className="w-full flex flex-col-reverse md:flex-row-reverse gap-6 md:gap-8 bg-transparent mt-10">
      {reviews.map((review, index) => (
        <ReviewCard
          key={index} // Unique key for React list
          name={review.name} // Pass name
          location={review.location} // Pass location (role)
          description={review.description} // Pass review text
          img={review.img} // Pass image
        />
      ))}
    </div>
  );
};

export default ReviewFlex;
