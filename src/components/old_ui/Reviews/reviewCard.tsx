"use client";
import Image from "next/image";
import { Rating } from "@mui/material";
import { styleText } from "util";
interface Review {
  name: string;
  location: string;
  description: string;
  img: string;
}
const ReviewCard: React.FC<Review> = ({ name, location, description, img }) => {
  return (
    <div className="bg-[#fff] basis-1/3 rounded-[10px] shadow-sm flex flex-col justify-start px-4 pt-0 pb-4 items-center ">
      <div className="flex w-full  flex-row-reverse justify-between">
        <div className="flex items-center justify-center h-[70%]">
          <Rating
            name="half-rating-read"
            defaultValue={5}
            precision={0.5}
            readOnly
            size="small"
            sx={{
              "& .MuiRating-iconFilled": {
                color: "#FFCC00", // Change filled star color
              },
            }}
          />
        </div>
        <div className="flex flex-col items-start justify-center text-xs mx-2">
          <span className="font-bold mb-1 text-second">{name}</span>
          <span className="text-subT">{location}</span>
        </div>
        <div className="rounded-full overflow-hidden w-auto my-4 shrink-0">
          <Image src={img} alt="avatar" width={50} height={50} loading="lazy" />
        </div>
      </div>
      <div className="text-sm ltr:text-xs w-full  my-1 text-subDarker">
        <span>{description}</span>
      </div>
    </div>
  );
};

export default ReviewCard;
