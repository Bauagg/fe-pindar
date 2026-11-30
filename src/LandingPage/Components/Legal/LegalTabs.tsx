import { Building2, FileText, PhoneCall, ShieldCheck } from "lucide-react";
import { FaRegCircleQuestion } from "react-icons/fa6";

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  {
    id: "about",
    label: "Tentang",
    icon: Building2,
  },
  {
    id: "terms",
    label: "Syarat & Ketentuan",
    icon: FileText,
  },
  {
    id: "privacy",
    label: "Kebijakan Privasi",
    icon: ShieldCheck,
  },
  {
    id: "kebijakan-smki",
    label: "Kebijakan SMKI",
    icon: ShieldCheck,
  },

  {
    id: "hubungi-kami",
    label: "Hubungi Kami",
    icon: PhoneCall,
  },

  {
    id: "faq",
    label: "FAQ",
    icon: FaRegCircleQuestion,
  },
];

const LegalTabs = ({ activeTab, setActiveTab }: Props) => {
  return (
    <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-3 flex flex-wrap gap-3 mb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2
              px-5 py-3 rounded-2xl
              font-bold transition-all duration-300
              text-sm md:text-base
              ${activeTab === tab.id ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
            `}>
            <Icon className="w-3 md:w-5 h-3 md:h-5" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default LegalTabs;
