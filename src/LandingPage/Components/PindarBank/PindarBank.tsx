import { ArrowRight } from "lucide-react";

export default function PindarBankSection() {
  return (
    <div className="max-sm:mt-5 mt-10 px-4 sm:px-6 max-w-6xl mx-auto">
      <a
        href="https://pindarbank.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex overflow-hidden rounded-2xl bg-white border border-blue-100 shadow-lg shadow-blue-900/15 transition hover:shadow-xl hover:shadow-red-600/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-500">
        {/* Logo di area putih supaya warnanya menonjol */}
        <div className="flex w-20 sm:w-36 md:w-44 shrink-0 items-center justify-center px-2 sm:px-4">
          <img src="/images/pindar-bank.png" alt="Logo Bank Pindar" className="h-11 sm:h-16 w-auto max-w-full object-contain motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110" />
        </div>

        {/* Panel biru dengan lengkung merah, mengikuti bentuk logo */}
        <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 bg-gradient-to-br from-[#001f7a] via-[#0047cc] to-[#0a6cf0] border-l-[6px] sm:border-l-8 border-[#e50914] rounded-l-[2rem] sm:rounded-l-[3rem] py-3 sm:py-4 pl-5 sm:pl-8 pr-3 sm:pr-5">
          <div className="min-w-0">
            <h2 className="text-white font-extrabold text-sm sm:text-xl md:text-2xl leading-tight">Kunjungi Bank Pindar</h2>
            <p className="mt-0.5 sm:mt-1 text-blue-100 text-[11px] leading-snug sm:text-sm">Solusi perbankan yang mudah untuk kebutuhan finansial Anda</p>
          </div>

          <span className="inline-flex shrink-0 self-start sm:self-auto items-center gap-1.5 rounded-full bg-[#e50914] ring-1 sm:ring-2 ring-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm font-bold text-white whitespace-nowrap group-hover:bg-white group-hover:text-[#e50914] transition-colors">
            Kunjungi sekarang
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 motion-safe:transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </a>
    </div>
  );
}
