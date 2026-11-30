import { NavLink } from "react-router-dom";

const categories = [
  {
    title: "Pindar",
    image: "/images/kartu.png",
    link: "/pindar",
  },
  {
    title: "Kartu Kredit",
    image: "/images/kartu2.png",
    link: "/kartukredit",
  },
  {
    title: "KTA",
    image: "/images/kartu.png",
    link: "/pinjaman-bank",
  },
  {
    title: "Multifinance",
    image: "/images/multifinance.png",
    link: "/multi-finance",
  },
  {
    title: "Paylater",
    image: "/images/paylater-icon.png",
    link: "/paylater",
  },
  {
    title: "KPR",
    image: "/images/kpr-icon.png",
    link: "/kpr",
  },
];

const HeroUdin = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white -mt-10">
      {/* ===== BACKGROUND MERAH SETENGAH ===== */}
      <div className="absolute top-0 left-0 w-full max-sm:h-[60%] h-[40%] bg-red-600 max-sm:rounded-ee-[50px] max-sm:rounded-es-[50px] rounded-ee-[120px] rounded-es-[120px]" />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10">
        {/* ================= CATEGORY ================= */}
        <div className="pt-5 md:pt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 max-sm:mt-7">
            {/* HP & tablet: 3 kolom (2 row) | Desktop: 6 kolom (1 row) */}
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4 lg:gap-4">
              {categories.map((item) => (
                <NavLink
                  key={item.title}
                  to={item.link}
                  className="group bg-white rounded-2xl sm:rounded-3xl
                    p-2 sm:p-3 md:p-4 lg:p-4
                    shadow-lg hover:shadow-2xl
                    transition transform hover:-translate-y-1">
                  {/* ICON / IMAGE */}
                  <div className="flex justify-center mb-2 sm:mb-3 md:mb-4">
                    <img src={item.image} alt={item.title} className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />
                  </div>

                  {/* TITLE */}
                  <h3
                    className="
                      text-center font-semibold text-gray-800
                      text-[11px] sm:text-sm md:text-base
                      group-hover:text-red-500 transition
                      leading-tight
                    ">
                    {item.title}
                  </h3>
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        {/* ================= TRENDING ================= */}
        <div className="max-sm:mt-5 mt-10 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-2xl sm:rounded-3xl p-6 flex items-center justify-between gap-3 sm:gap-4 md:gap-6 shadow-xl">
            <div className="min-w-0">
              <h2
                className="
                  text-white font-bold
                  text-md sm:text-xl md:text-2xl
                  leading-tight
                ">
                Pindar <span className="mx-0.5 inline-block -skew-x-12 align-middle text-[0.85em] font-black text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.6)]">✕</span> Paylater
              </h2>
            </div>

            <NavLink
              to="/paylater"
              className="
                shrink-0
                inline-flex items-center gap-2
                border border-white text-white
                px-3 sm:px-4 md:px-5
                py-2 sm:py-2.5 md:py-2
                rounded-full
                text-xs sm:text-sm md:text-base
                hover:bg-white hover:text-red-600
                transition font-medium
                whitespace-nowrap
              ">
              Lihat Semua →
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroUdin;
