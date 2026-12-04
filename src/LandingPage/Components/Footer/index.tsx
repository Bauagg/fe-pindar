import { useEffect, useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Phone, ChevronRight, Building, X, Smartphone, Clock } from "lucide-react";
import { FaTiktok, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const menuLinks = [
  { title: "Beranda", path: "/" },
  { title: "Pindar", path: "/pindar" },
  { title: "Kartu Kredit", path: "/kartukredit" },
  { title: "KTA", path: "/pinjaman-bank" },
  { title: "Multifinance", path: "/multi-finance" },
  { title: "Paylater", path: "/paylater" },
  { title: "KPR", path: "/kpr" },
];

const informationLinks = [
  { title: "Tentang Kami", path: "/legal/about" },
  { title: "Syarat & Ketentuan", path: "/legal/terms" },
  { title: "Kebijakan Privasi", path: "/legal/privacy" },
  { title: "Kebijakan SMKI", path: "/legal/kebijakan-smki" },
  { title: "FAQ", path: "/legal/faq" },
  { title: "HAKI", path: "/legal/haki" },
  { title: "Hubungi Kami", path: "/legal/hubungi-kami" },
];

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/pindar.id/", icon: Instagram },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61584208739946&sk=reels_tab", icon: Facebook },
  { name: "TikTok", href: "https://www.tiktok.com/@semuauntukpindar?lang=id-ID", icon: FaTiktok },
  { name: "Youtube", href: "https://www.youtube.com/channel/UCy8Py5KQceDpxGiJWAi04pg", icon: FaYoutube },
];

const certifications = [
  { src: "/images/logo-pse.png", alt: "Logo PSE - Penyelenggara Sistem Elektronik Terdaftar" },
  { src: "/images/logo-iso.png", alt: "Logo ISO - Sertifikasi Standar Internasional" },
];

const storeBadges = [
  { name: "App Store", src: "/images/logo-apsstore.png", alt: "Unduh Pindar di App Store" },
  { name: "Google Play", src: "/images/logo-playstore.png", alt: "Unduh Pindar di Google Play" },
];

const contactIconClass = "w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0";
const navLinkClass = "flex items-center gap-2 text-red-100 hover:text-white transition-all duration-300 text-sm sm:text-base group";
const socialClass = "w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 flex items-center justify-center";

const Footer = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState("");

  const openModal = (storeName: string) => {
    setSelectedStore(storeName);
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  // Tutup modal dengan tombol Esc + kunci scroll saat modal terbuka
  useEffect(() => {
    if (!showModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowModal(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [showModal]);

  return (
    <>
      <footer className="bg-gradient-to-b from-red-600 to-red-700 text-white mt-16 overflow-hidden">
        {/* TOP */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* BRAND */}
            <div>
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center font-black text-xl">
                  <img src="/images/pindar.png" alt="Logo Pindar" className="w-10 h-12" />
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl font-black">PINDAR</h2>
                  <p className="text-red-100 text-sm">Platform pilihan Pinjaman Daring</p>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-red-100 leading-relaxed">
                Membantu masyarakat menemukan dan membandingkan berbagai layanan keuangan legal—mulai dari Pindar (Pinjaman Daring), Kartu Kredit (CC), KTA, Multifinance, Leaseback BPKB, Paylater, hingga KPR—secara lebih aman, transparan,
                dan terpercaya.
              </p>

              {/* SOCIAL */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((item) => (
                  <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name} className={socialClass}>
                    <item.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              {/* DOWNLOAD APP */}
              <div className="mt-8">
                <p className="text-sm sm:text-base font-black flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  Unduh Aplikasi Pindar
                </p>
                <p className="text-red-100 text-xs sm:text-sm mt-1">Cek pinjaman lebih cepat, langsung dari genggamanmu.</p>

                <div className="flex flex-wrap items-center gap-3 mt-4">
                  {storeBadges.map((store) => (
                    <button
                      key={store.name}
                      type="button"
                      onClick={() => openModal(store.name)}
                      aria-label={store.alt}
                      className="rounded-lg bg-white p-0.5 shadow-lg hover:scale-105 hover:shadow-xl active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                      <img src={store.src} alt={store.alt} className="h-10 sm:h-11 w-auto object-contain" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* MENU */}
            <div>
              <h3 className="text-lg font-black mb-5">Menu</h3>

              <div className="space-y-3">
                {menuLinks.map((item) => (
                  <Link key={item.path} to={item.path} className={navLinkClass}>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-all duration-300" />
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* INFORMATION */}
            <div>
              <h3 className="text-lg font-black mb-5">Informasi</h3>

              <div className="space-y-3">
                {informationLinks.map((item) => (
                  <Link key={item.path} to={item.path} className={navLinkClass}>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-all duration-300" />
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-lg font-black mb-5">Kontak</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className={contactIconClass}>
                    <MapPin className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-sm sm:text-base">Alamat</p>
                    <p className="text-red-100 text-sm leading-relaxed">
                      Wisma Nugra Santana <br />
                      Tanah Abang, Kota Jakarta Pusat, DKI Jakarta
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className={contactIconClass}>
                    <Mail className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-sm sm:text-base">Email</p>
                    <p className="text-red-100 text-sm break-all">cs@pindar.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className={contactIconClass}>
                    <Phone className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-sm sm:text-base">Nomor Telepon</p>
                    <a href="https://wa.me/628134262738" target="_blank" rel="noopener noreferrer" className="text-red-100 text-sm break-all hover:underline">
                      +62 813-4262-738
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className={contactIconClass}>
                    <Building className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-sm sm:text-base">PT. Pindar Untuk Semua (dalam proses sertifikasi OJK)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-center md:justify-between gap-6">
            <p className="text-sm sm:text-base font-bold text-white text-center md:text-left">Terdaftar & Tersertifikasi</p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {certifications.map((item) => (
                <div key={item.src} className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-lg hover:scale-105 transition-all duration-300">
                  <img src={item.src} alt={item.alt} className="h-12 sm:h-14 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-red-100 text-center md:text-left">
              © 2026 <span className="font-bold text-white">PINDAR</span>. All Rights Reserved.
            </p>

            <p className="text-xs sm:text-sm text-red-100 text-center md:text-right">Dibuat untuk pengalaman finansial yang lebih aman & modern.</p>
          </div>
        </div>
      </footer>

      {/* MODAL - SEDANG DALAM PROSES */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" onClick={closeModal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="relative w-full max-w-md rounded-3xl bg-white text-gray-800 shadow-2xl overflow-hidden animate-[popIn_0.25s_ease-out]" onClick={(e) => e.stopPropagation()}>
            {/* Header gradient */}
            <div className="relative bg-gradient-to-br from-red-500 to-red-700 px-6 pt-10 pb-12 text-center">
              <button type="button" onClick={closeModal} aria-label="Tutup" className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-300">
                <X className="w-5 h-5" />
              </button>

              <div className="relative mx-auto w-20 h-20">
                <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                <div className="relative w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <Clock className="w-10 h-10 text-red-600" />
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="-mt-6 rounded-t-3xl bg-white px-6 pt-8 pb-6 text-center">
              <span className="inline-block rounded-full bg-red-50 text-red-600 text-xs font-bold px-3 py-1 mb-3">Segera Hadir</span>

              <h3 id="modal-title" className="text-xl sm:text-2xl font-black text-gray-900">
                Sedang Dalam Proses
              </h3>

              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                Aplikasi Pindar untuk <span className="font-bold text-red-600">{selectedStore}</span> sedang kami siapkan. Nantikan kehadirannya dalam waktu dekat, ya!
              </p>

              <div className="mt-5 rounded-2xl bg-gray-50 border border-gray-100 px-4 py-3 text-xs sm:text-sm text-gray-500">Sementara itu, kamu tetap bisa menikmati semua layanan Pindar lewat website ini.</div>

              <button
                type="button"
                onClick={closeModal}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-300">
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keyframes untuk animasi modal */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>
  );
};

export default Footer;
