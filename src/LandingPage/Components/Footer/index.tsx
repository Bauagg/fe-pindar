import { Facebook, Instagram, Mail, MapPin, Phone, ChevronRight, Building } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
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

  const certifications = [
    {
      src: "/images/logo-pse.png",
      alt: "Logo PSE - Penyelenggara Sistem Elektronik Terdaftar",
      label: "",
    },
    {
      src: "/images/logo-iso.png",
      alt: "Logo ISO - Sertifikasi Standar Internasional",
      label: "",
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-red-600 to-red-700 text-white mt-16 overflow-hidden">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3">
              <div
                className="
                  w-16 h-16
                  rounded-2xl
                  bg-white/15
                  backdrop-blur-md
                  flex items-center justify-center
                  font-black
                  text-xl
                ">
                <img src="/images/pindar.png" alt="" className="w-10 h-12" />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black">PINDAR</h2>

                <p className="text-red-100 text-sm">Platform pilihan Pinjaman Daring</p>
              </div>
            </div>

            <p
              className="
    mt-5
    text-sm sm:text-base
    text-red-100
    leading-relaxed
  ">
              Membantu masyarakat menemukan dan membandingkan berbagai layanan keuangan legal—mulai dari Pindar (Pinjaman Daring), Kartu Kredit (CC), KTA, Multifinance, Leaseback BPKB, Paylater, hingga KPR—secara lebih aman, transparan, dan
              terpercaya.
            </p>

            {/* SOCIAL */}
            <div className="flex items-center gap-3 mt-6">
              <Link
                to="https://www.instagram.com/pindar.id/"
                target="_blank"
                className="
                  w-11 h-11
                  rounded-2xl
                  bg-white/10
                  hover:bg-white/20
                  transition-all duration-300
                  flex items-center justify-center
                ">
                <Instagram className="w-5 h-5" />
              </Link>

              <Link
                to="https://www.facebook.com/profile.php?id=61584208739946&sk=reels_tab"
                target="_blank"
                className="
                  w-11 h-11
                  rounded-2xl
                  bg-white/10
                  hover:bg-white/20
                  transition-all duration-300
                  flex items-center justify-center
                ">
                <Facebook className="w-5 h-5" />
              </Link>

              <Link
                to="https://www.tiktok.com/@pindar.id"
                target="_blank"
                className="
                  w-11 h-11
                  rounded-2xl
                  bg-white/10
                  hover:bg-white/20
                  transition-all duration-300
                  flex items-center justify-center
                ">
                <FaTiktok className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* MENU */}
          <div>
            <h3 className="text-lg font-black mb-5">Menu</h3>

            <div className="space-y-3">
              {menuLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="
                    flex items-center gap-2
                    text-red-100
                    hover:text-white
                    transition-all duration-300
                    text-sm sm:text-base
                    group
                  ">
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
              {informationLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="
                    flex items-center gap-2
                    text-red-100
                    hover:text-white
                    transition-all duration-300
                    text-sm sm:text-base
                    group
                  ">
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
                <div
                  className="
                    w-11 h-11
                    rounded-2xl
                    bg-white/10
                    flex items-center justify-center
                    shrink-0
                  ">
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
                <div
                  className="
                    w-11 h-11
                    rounded-2xl
                    bg-white/10
                    flex items-center justify-center
                    shrink-0
                  ">
                  <Mail className="w-5 h-5" />
                </div>

                <div>
                  <p className="font-semibold text-sm sm:text-base">Email</p>

                  <p className="text-red-100 text-sm break-all">cs@pindar.id</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="
      w-11 h-11
      rounded-2xl
      bg-white/10
      flex items-center justify-center
      shrink-0
    ">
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
                <div
                  className="
      w-11 h-11
      rounded-2xl
      bg-white/10
      flex items-center justify-center
      shrink-0
    ">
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
        <div
          className="
            max-w-7xl
            mx-auto
            px-4 sm:px-6 lg:px-8
            py-8
            flex flex-col md:flex-row
            items-center justify-center md:justify-between
            gap-6
          ">
          <p className="text-sm sm:text-base font-bold text-white text-center md:text-left">Terdaftar & Tersertifikasi</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {certifications.map((item, index) => (
              <div
                key={index}
                className="
                  flex items-center gap-3
                  bg-white
                  rounded-2xl
                  px-4 py-3
                  shadow-lg
                  hover:scale-105
                  transition-all duration-300
                ">
                <img src={item.src} alt={item.alt} className="h-12 sm:h-14 w-auto object-contain" />

                {/* <span className="text-xs sm:text-sm font-semibold text-red-700 hidden sm:block">{item.label}</span> */}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/10">
        <div
          className="
            max-w-7xl
            mx-auto
            px-4 sm:px-6 lg:px-8
            py-5
            flex flex-col md:flex-row
            items-center justify-between
            gap-3
          ">
          <p className="text-xs sm:text-sm text-red-100 text-center md:text-left">
            © 2026 <span className="font-bold text-white">PINDAR</span>. All Rights Reserved.
          </p>

          <p className="text-xs sm:text-sm text-red-100 text-center md:text-right">Dibuat untuk pengalaman finansial yang lebih aman & modern.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
