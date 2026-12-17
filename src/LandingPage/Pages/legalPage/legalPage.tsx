import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../../Components/Navbar";
import Seo from "../../Components/Seo";

import LegalTabs from "../../Components/Legal/LegalTabs";
import AboutUs from "../../Components/Legal/AboutUs";
import TermsCondition from "../../Components/Legal/TermsCondition";
import PrivacyPolicy from "../../Components/Legal/PrivacyPolicy";
import ContactUs from "../../Components/Legal/Contactus";
import Smki from "../../Components/Legal/Smki";
import FAQ from "../../Components/Legal/FAQ";
import Haki from "../../Components/Legal/Haki";
import Footer from "../../Components/Footer";

const LEGAL_SEO: Record<string, { title: string; description: string }> = {
  about: {
    title: "Tentang Kami",
    description: "Kenali Pindar Bank: visi, misi, dan komitmen kami menghadirkan layanan keuangan yang ringan, aman, dan mudah diakses dari satu platform.",
  },
  terms: {
    title: "Syarat dan Ketentuan",
    description: "Baca syarat dan ketentuan penggunaan layanan Pindar Bank sebelum memakai platform kami.",
  },
  privacy: {
    title: "Kebijakan Privasi",
    description: "Cara Pindar Bank mengumpulkan, menggunakan, dan melindungi data pribadi kamu.",
  },
  "kebijakan-smki": {
    title: "Kebijakan SMKI",
    description: "Kebijakan Sistem Manajemen Keamanan Informasi (SMKI) Pindar Bank untuk menjaga keamanan dan kerahasiaan data pengguna.",
  },
  faq: {
    title: "FAQ: Pertanyaan yang Sering Diajukan",
    description: "Jawaban atas pertanyaan umum seputar layanan Pindar Bank: pengajuan, persyaratan, keamanan data, dan cara menghubungi kami.",
  },
  haki: {
    title: "Hak Kekayaan Intelektual (HAKI)",
    description: "Informasi hak kekayaan intelektual Pindar Bank, termasuk merek, logo, dan konten di platform ini.",
  },
  "hubungi-kami": {
    title: "Hubungi Kami",
    description: "Punya pertanyaan atau butuh bantuan? Hubungi tim Pindar Bank lewat kontak resmi kami.",
  },
};

const LegalPage = () => {
  const { tab } = useParams();

  const navigate = useNavigate();

  const activeTab = tab || "about";

  const setActiveTab = (value: string) => {
    navigate(`/legal/${value}`);
  };

  // Tab tidak dikenal: pakai SEO "about" tapi jangan diindeks
  const seo = LEGAL_SEO[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-white font-signika">
      <Seo title={seo?.title ?? LEGAL_SEO.about.title} description={seo?.description ?? LEGAL_SEO.about.description} path={`/legal/${activeTab}`} noIndex={!seo} />

      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-700" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl mt-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">Legal Information</h1>

            <p className="mt-6 text-white/90 text-base md:text-lg leading-relaxed">Informasi legal, kebijakan privasi, dan tentang platform.</p>
          </div>
        </div>
      </section>

      <section className="relative -mt-8 lg:-mt-10 px-3 lg:px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <LegalTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl p-6 lg:p-10">
            {activeTab === "about" && <AboutUs />}

            {activeTab === "terms" && <TermsCondition />}

            {activeTab === "privacy" && <PrivacyPolicy />}

            {activeTab === "kebijakan-smki" && <Smki />}

            {activeTab === "faq" && <FAQ />}
            {activeTab === "haki" && <Haki />}

            {activeTab === "hubungi-kami" && <ContactUs />}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LegalPage;
