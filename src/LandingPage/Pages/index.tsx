import React from "react";
// import Fitur from "../Components/About/Fitur";
// import About from "../Components/Fitur";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

import HeroSection from "../Components/Hero";
import RekomendasiApp from "../Components/pinjamanDaring/RecomentPinjaman";
import EducationLanding from "../Components/Education/EducationLanding";
import RekomendasiCreditCard from "../Components/RecomentCC/RecomentCC";
import PopularPlus from "../Components/Iklan/popularplus";
import PopularDeal from "../Components/Iklan/populardeal";
import RekomendasiPinjamanBank from "../RekomendasiPinjamanBank/RekomendasiPinjamanBank";
import RekomendasiMultifinance from "../Components/multifinance/RekomendasiMultifinance";
import BannerMultifinance from "../Components/Iklan/bannerMultifinance";
import VideoPindar from "../Components/Iklan/VideoPindar";
import KprSection from "../Components/Kpr/KprSection";
import ChatAIPindar from "./ChatAIPindar/ChatAIPindar";

const LandingPageUdin: React.FC = () => {
  return (
    <section className="font-signika  mx-auto ">
      <div className="fixed top-0 left-0 z-40 bg-white">
        <Navbar />
      </div>

      <section className="pt-[80px] grid grid-cols-1">
        <>
          <div>
            <HeroSection />
          </div>

          <div className="mt-6 md:mt-12">
            <VideoPindar />
          </div>

          <div>
            <KprSection />
          </div>
          {/* <div className="mt-6 md:mt-12">
            <PopularPlus />
          </div> */}
          <div>
            <RekomendasiApp />
          </div>

          <div className="mt-10 md:mt-12">
            <BannerMultifinance />
          </div>
          <div>
            <RekomendasiMultifinance />
          </div>
          <div>
            <RekomendasiCreditCard />
          </div>
          <div>
            <RekomendasiPinjamanBank />
          </div>
          <div className="mt-10 md:mt-14">
            <PopularDeal />
          </div>

          <div>
            <EducationLanding />
          </div>

          {/* <ChatAIPindar userInfo={{ province: "Bali", city: "Kab. Badung", cityId: "1" }} /> */}
          <Footer />
        </>
      </section>
    </section>
  );
};

export default LandingPageUdin;
