import { ArrowUpRight } from "lucide-react";

const URL = "https://pindarbank.com/";
const WRAP = "max-sm:mt-5 mt-10 px-4 sm:px-6 max-w-6xl mx-auto";
const LOGO = "/images/pindar-bank.png";

/* Versi A: gelap premium, logo raksasa jadi latar */
export default function PindarBankSectionDark() {
  return (
    <div className={WRAP}>
      <a
        href={URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 sm:gap-5 overflow-hidden rounded-2xl sm:rounded-3xl bg-[#07123d] p-3 sm:p-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500">
        <div className="pointer-events-none absolute -left-10 -top-16 h-40 w-40 rounded-full bg-[#e50914]/50 blur-3xl" />
        <div className="pointer-events-none absolute right-10 -bottom-20 h-48 w-48 rounded-full bg-[#0a6cf0]/60 blur-3xl" />
        <img
          src={LOGO}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-12 sm:right-24 top-1/2 h-40 sm:h-56 -translate-y-1/2 -rotate-12 opacity-15 motion-safe:transition-transform motion-safe:duration-500 group-hover:rotate-0"
        />

        <div className="relative flex h-14 w-14 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-white p-1.5 sm:p-2">
          <img src={LOGO} alt="Logo Bank Pindar" className="max-h-full max-w-full object-contain" />
        </div>

        <div className="relative min-w-0 flex-1">
          <h2 className="text-white font-extrabold text-sm sm:text-2xl leading-tight">Kunjungi Bank Pindar</h2>
          <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm leading-snug text-blue-100">Solusi perbankan yang mudah untuk kebutuhan finansial Anda</p>
        </div>

        <span className="relative flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#e50914] text-white group-hover:bg-white group-hover:text-[#e50914] transition-colors">
          <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
      </a>
    </div>
  );
}

/* Versi B: terang dan bersih, bingkai gradasi merah-biru */
export function PindarBankSectionLight() {
  return (
    <div className={WRAP}>
      <a
        href={URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-2xl sm:rounded-full bg-gradient-to-r from-[#e50914] to-[#0047cc] p-[2px] shadow-lg shadow-blue-900/15 transition hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500">
        <div className="flex items-center gap-3 sm:gap-5 rounded-[14px] sm:rounded-full bg-white p-3 sm:pl-8 sm:pr-3">
          <img src={LOGO} alt="Logo Bank Pindar" className="h-10 sm:h-14 w-auto shrink-0 object-contain motion-safe:transition-transform group-hover:scale-110" />

          <div className="min-w-0 flex-1 border-l border-slate-200 pl-3 sm:pl-5">
            <h2 className="text-[#07123d] font-extrabold text-sm sm:text-2xl leading-tight">Kunjungi Bank Pindar</h2>
            <p className="mt-0.5 text-[11px] sm:text-sm leading-snug text-slate-600">Solusi perbankan yang mudah untuk kebutuhan finansial Anda</p>
          </div>

          <span className="flex h-9 w-9 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e50914] to-[#0047cc] text-white">
            <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 motion-safe:transition-transform group-hover:rotate-45" />
          </span>
        </div>
      </a>
    </div>
  );
}
