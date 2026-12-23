import React from "react";
// import Fitur from "../Components/About/Fitur";
// import About from "../Components/Fitur";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

import HeroSection from "../Components/Hero";
import RekomendasiApp from "../Components/pinjamanDaring/RecomentPinjaman";
import EducationLanding from "../Components/Education/EducationLanding";
import RekomendasiCreditCard from "../Components/RecomentCC/RecomentCC";
import PopularDeal from "../Components/Iklan/populardeal";
import RekomendasiPinjamanBank from "../RekomendasiPinjamanBank/RekomendasiPinjamanBank";
import RekomendasiMultifinance from "../Components/multifinance/RekomendasiMultifinance";
import BannerMultifinance from "../Components/Iklan/bannerMultifinance";
import VideoPindar from "../Components/Iklan/VideoPindar";
import KprSection from "../Components/Kpr/KprSection";
import ChatPindarFloating from "./ChatAIPindar/ChatPindarFloating";
import Seo from "../Components/Seo";
import PindarBankSection from "../Components/PindarBank/PindarBank";
import PindarBankSectionDark, { PindarBankSectionLight } from "../Components/PindarBank/PindarBankTwo";

const LandingPageUdin: React.FC = () => {
  return (
    <section className="font-signika  mx-auto ">
      <Seo title="Pindar – Marketplace Finansial Indonesia" description="Pindar.id adalah marketplace finansial Indonesia yang memudahkan masyarakat menemukan dan membandingkan berbagai solusi keuangan dalam satu platform." path="/" />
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
            <PindarBankSectionDark />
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

          <ChatPindarFloating />
          <Footer />
        </>
      </section>
    </section>
  );
};

export default LandingPageUdin;
