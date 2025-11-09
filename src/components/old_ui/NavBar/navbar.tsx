import Image from "next/image";
import Button from "../Button/button";
import Link from "next/link";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const t = useTranslations("landing.nav");
  return (
    <div className="w-[75%] sm:max-xl:w-full sm:max-xl:rounded-none sm:max-xl:top-0 p-7 z-99 shadow-md fixed top-2  rounded-[15px]  h-[75px]  bg-second flex items-center justify-between flex-row-reverse ">
      {/* left */}
      <div className="">
        <Link className="" href="/login">
          <Button
            className=" font-semibold px-5 hover:text-main"
            content={t("login")}
            bgColor="bg-second"
          />
        </Link>
        <Link className="" href="/register">
          <Button
            className="px-5 py-2 font-semibold hover:bg-main-hover"
            content={t("free_trial")}
            rounded="rounded-md"
          />
        </Link>
      </div>
      {/* mid */}
      <div className="text-bg-card font-semibold flex items-center justify-center">
        <Link className=" px-4 text-sm hover:text-main" href={"#section1"}>
          {t("features")}
        </Link>
        <Link className=" px-4 text-sm hover:text-main" href={"#section3"}>
          {t("testimonials")}
        </Link>
        <Link className=" px-4 text-sm hover:text-main" href={"#section2"}>
          {t("pricing")}
        </Link>
        <Link className=" px-4 text-sm hover:text-main" href={"#section4"}>
          {t("faq")}
        </Link>
      </div>
      {/* right */}
      <Link className="" href={"#mainSecion"}>
        <Image src="/logo.svg" alt="logo" width={150} height={26} />
      </Link>
    </div>
  );
};

export default Navbar;
