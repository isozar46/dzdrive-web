import CardGrid from "../../../components/old_ui/CardSection/cardGrid";
import Navbar from "../../../components/old_ui/NavBar/navbar";
import FirstSection from "../../../components/old_ui/FirstSection/firstSection";
import FirstText from "../../../components/old_ui/FirstTextSection/firstText";
import SecondText from "../../../components/old_ui/SecondTextSection/secondText";
import Pricing from "../../../components/old_ui/Pricing/pricingFlex";
import ThirdText from "../../../components/old_ui/ThridText/thirdText";
import ReviewFlex from "../../../components/old_ui/Reviews/reviewFlex";
import TrailContainer from "../../../components/old_ui/TrailContianer/trail";
import FourthText from "../../../components/old_ui/Questions/fourth";
import Question from "../../../components/old_ui/Questions/question";
import Footer from "../../../components/old_ui/Footer/footer";
import { use } from "react";
import { setRequestLocale } from "next-intl/server";

const LandingPage = ({
  params,
}: {
  params: Promise<{ locale: "en" | "fr" | "ar" }>;
}) => {
  const { locale } = use(params);

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <div className="flex items-center justify-center bg-bg-body">
      <div className="w-[75%] max-w-[1200px] sm:w-full sm:px-4 flex flex-col items-center bg-transparent">
        {/* top-nav */}
        <Navbar />
        {/* laptop section */}
        <FirstSection />
        {/* text 1 section */}
        <FirstText />
        {/* grid section */}
        <CardGrid />
        {/* text 2 section */}
        <SecondText />
        {/* pricing section */}
        <Pricing />
        {/* reviews */}
        <ThirdText />
        <ReviewFlex />
        {/* free trail contianer */}
        <TrailContainer />
        {/* questions */}
        <FourthText />
        <Question />
        {/* footer */}
        <Footer />
      </div>
    </div>
  );
};
export default LandingPage;
