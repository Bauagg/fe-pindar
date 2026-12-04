import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const ChatPindarFloating = () => {
  return (
    <Link to="/chat-pindar" aria-label="Buka Halo Pindar" className="fixed bottom-5 right-5 z-[90] group flex items-center gap-3">
      {/* Label */}
      <div className="relative hidden sm:block">
        <div className="rounded-2xl bg-white px-4 py-2.5 shadow-xl border border-red-100 transition-all duration-300 group-hover:-translate-x-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>

            <div>
              <p className="text-sm font-black text-gray-800 leading-none">Halo Pindar</p>
              <p className="mt-1 text-[10px] text-gray-500">Ada yang bisa kami bantu?</p>
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-red-100 bg-white" />
      </div>

      {/* Floating Robot */}
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-red-500 blur-xl opacity-30 transition-opacity duration-300 group-hover:opacity-60" />

        {/* Lingkaran merah (TANPA overflow-hidden supaya robot bisa keluar) */}
        <div className="relative h-16 w-16 rounded-full border-4 border-white bg-gradient-to-br from-red-500 via-red-600 to-red-700 shadow-2xl transition-all duration-300 group-hover:scale-110 group-active:scale-95 sm:h-[68px] sm:w-[68px]">
          {/* Robot nongol keluar dari lingkaran */}
          <img src="/images/robot-pindar.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-4 left-1/2 h-[118px] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-lg" />

          <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-yellow-400">
            <Sparkles size={10} className="text-red-700" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ChatPindarFloating;
