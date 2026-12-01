import { useEffect, useRef, useState } from "react";
import { Building2, ChevronLeft, ChevronRight, Dock, FileText, PhoneCall, ShieldCheck } from "lucide-react";
import { FaRegCircleQuestion } from "react-icons/fa6";

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  { id: "about", label: "Tentang", icon: Building2 },
  { id: "terms", label: "Syarat & Ketentuan", icon: FileText },
  { id: "privacy", label: "Kebijakan Privasi", icon: ShieldCheck },
  { id: "kebijakan-smki", label: "Kebijakan SMKI", icon: ShieldCheck },
  { id: "hubungi-kami", label: "Hubungi Kami", icon: PhoneCall },
  { id: "faq", label: "FAQ", icon: FaRegCircleQuestion },
  { id: "haki", label: "HAKI", icon: Dock },
];

const LegalTabs = ({ activeTab, setActiveTab }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollByAmount = (dir: 1 | -1) => {
    scrollRef.current?.scrollBy({ left: dir * 200, behavior: "smooth" });
  };

  // cek saat mount & saat ukuran layar berubah
  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  // tab aktif otomatis tergulung ke tengah
  useEffect(() => {
    const el = scrollRef.current?.querySelector<HTMLElement>(`[data-tab="${activeTab}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [activeTab]);

  return (
    <div className="relative bg-white rounded-[2rem] shadow-xl border border-gray-100 p-3 mb-6 overflow-hidden">
      <div ref={scrollRef} onScroll={checkScroll} className="flex gap-3 overflow-x-auto md:flex-wrap md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              data-tab={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                shrink-0 whitespace-nowrap
                flex items-center gap-2
                px-5 py-3 rounded-2xl
                font-bold transition-all duration-300
                text-sm md:text-base
                ${activeTab === tab.id ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
              `}>
              <Icon className="w-4 md:w-5 h-4 md:h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* PENANDA KIRI (mobile saja) */}
      <div
        className={`md:hidden absolute inset-y-0 left-0 w-14 flex items-center justify-start pl-2 bg-gradient-to-r from-white via-white/90 to-transparent transition-opacity duration-300 pointer-events-none ${
          canLeft ? "opacity-100" : "opacity-0"
        }`}>
        <button type="button" aria-label="Geser ke kiri" onClick={() => scrollByAmount(-1)} className={`w-8 h-8 rounded-full bg-red-500 text-white shadow-lg flex items-center justify-center ${canLeft ? "pointer-events-auto" : ""}`}>
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      {/* PENANDA KANAN (mobile saja) */}
      <div
        className={`md:hidden absolute inset-y-0 right-0 w-14 flex items-center justify-end pr-2 bg-gradient-to-l from-white via-white/90 to-transparent transition-opacity duration-300 pointer-events-none ${
          canRight ? "opacity-100" : "opacity-0"
        }`}>
        <button
          type="button"
          aria-label="Geser ke kanan"
          onClick={() => scrollByAmount(1)}
          className={`w-8 h-8 rounded-full bg-red-500 text-white shadow-lg flex items-center justify-center animate-pulse ${canRight ? "pointer-events-auto" : ""}`}>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default LegalTabs;
