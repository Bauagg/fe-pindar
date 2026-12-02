import { JSX, useEffect, useMemo, useRef, useState } from "react";
import { FiSearch, FiX, FiCreditCard } from "react-icons/fi";
import { FaMoneyBillWave } from "react-icons/fa";
import { HiOutlineBanknotes } from "react-icons/hi2";
import { Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { dummyPinjamanBank } from "../../../types/dummyPinjamanBank"; // sesuaikan path
import { dummyPayLater } from "../../../types/dummyPayLater"; // sesuaikan path

type TabKey = "pindar" | "kartukredit" | "kta" | "paylater";

// bentuk data seragam untuk semua tab
interface ResultItem {
  id: string;
  title: string;
  subtitle?: string;
  extra?: string;
  image: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

const baseURL = process.env.REACT_APP_API_BASE_URL;
const DEFAULT_LIMIT = 5;

// SESUAIKAN route detail dengan router kamu
const ROUTES: Record<TabKey, (id: string) => string> = {
  pindar: (id) => `/pindardetail/${id}`,
  kartukredit: (id) => `/creditcarddetail/${id}`,
  kta: (id) => `/pinjaman-bank/${id}`,
  paylater: (id) => `/paylater/${id}`,
};

const TABS: { key: TabKey; label: string; placeholder: string; title: string; icon: JSX.Element }[] = [
  { key: "pindar", label: "Pindar", title: "Cari Pindar", placeholder: "Cari nama pindar...", icon: <FaMoneyBillWave size={16} /> },
  { key: "kartukredit", label: "Kartu Kredit", title: "Cari Kartu Kredit", placeholder: "Cari kartu kredit...", icon: <FiCreditCard size={16} /> },
  { key: "kta", label: "KTA", title: "Cari Pinjaman Bank (KTA)", placeholder: "Cari bank atau produk KTA...", icon: <HiOutlineBanknotes size={16} /> },
  { key: "paylater", label: "Paylater", title: "Cari Paylater", placeholder: "Cari paylater...", icon: <Wallet size={16} /> },
];

/* ---------- helper ---------- */
const pick = (obj: any, keys: string[]) => {
  for (const k of keys) if (obj?.[k] !== undefined && obj?.[k] !== null && obj?.[k] !== "") return obj[k];
  return undefined;
};

// pastikan nilai selalu string, aman untuk dirender React
const toText = (v: any): string | undefined => {
  if (v === undefined || v === null || v === "") return undefined;
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (Array.isArray(v)) return v.map(toText).filter(Boolean).join(", ") || undefined;
  if (typeof v === "object") {
    return toText(pick(v, ["name", "title", "bankname", "bank_name", "label", "text", "nama"]));
  }
  return undefined;
};

const apiImage = (path?: string, prefix = "") => {
  if (!path) return "";
  return /^https?:\/\//.test(path) ? path : `${baseURL}${prefix}${path}`;
};

// cari array pertama di dalam response, apa pun nama field-nya
const extractList = (result: any): any[] => {
  const data = result?.data ?? result;
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const found = Object.values(data).find((v) => Array.isArray(v));
    if (found) return found as any[];
  }
  return [];
};

const formatRupiah = (v: unknown) => `Rp ${Number(v).toLocaleString("id-ID")}`;

/* ---------- mapper per tab ---------- */
const mapPindar = (r: any): ResultItem => ({
  id: String(r.id),
  title: r.lendername,
  subtitle: formatRupiah(r.maxloan),
  extra: r.maxtenor ? `Maksimal tenor ${r.maxtenor} bulan` : undefined,
  image: apiImage(r.imagelink),
});

// SESUAIKAN nama field dengan response API credit card kamu
const mapCreditCard = (r: any): ResultItem => ({
  id: String(r.id),
  title: r.title,
  subtitle: r.benefitName || undefined,
  extra: r.yearlyFee ? `Iuran tahunan: ${r.yearlyFee}` : undefined,
  image: apiImage(r.imageLink, "/api"),
});
const SearchPopup = ({ open, onClose }: Props) => {
  const navigate = useNavigate();

  const [tab, setTab] = useState<TabKey>("pindar");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState<ResultItem[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const activeTab = TABS.find((t) => t.key === tab)!;
  const isLocalTab = tab === "kta" || tab === "paylater";

  /* ---------- data lokal (KTA & Paylater), difilter di FE ---------- */
  const localItems = useMemo<ResultItem[]>(() => {
    if (tab === "kta") {
      return dummyPinjamanBank.map((d) => ({
        id: d.id,
        title: d.namaBank,
        subtitle: d.publisher,
        extra: d.detailPinjaman,
        image: d.imageLink,
      }));
    }
    if (tab === "paylater") {
      return dummyPayLater.map((d) => ({
        id: d.id,
        title: d.nama,
        subtitle: d.publisher,
        extra: d.limit,
        image: d.imageLink,
      }));
    }
    return [];
  }, [tab]);

  const localResults = useMemo(() => {
    if (!isLocalTab) return [];
    const q = search.trim().toLowerCase();
    if (!q) return localItems.slice(0, DEFAULT_LIMIT);
    return localItems.filter((i) => [i.title, i.subtitle, i.extra].some((f) => f?.toLowerCase().includes(q)));
  }, [isLocalTab, localItems, search]);

  /* ---------- fetch API (Pindar & Kartu Kredit) ---------- */
  useEffect(() => {
    if (!open || isLocalTab) return;

    const controller = new AbortController();
    const keyword = search.trim();

    const run = async () => {
      try {
        setLoading(true);
        let endpoint = "";

        if (tab === "pindar") {
          endpoint = keyword ? `${baseURL}/api/lender/list?search=${encodeURIComponent(keyword)}` : `${baseURL}/api/lender/list?limit=2`;
        } else {
          // credit card: limit & offset (halaman pertama = 0)
          endpoint = `${baseURL}/api/credit-card/search?limit=${DEFAULT_LIMIT}&offset=0`;
          if (keyword) endpoint += `&search=${encodeURIComponent(keyword)}`; // SESUAIKAN nama param keyword
        }

        const response = await fetch(endpoint, { signal: controller.signal });
        const result = await response.json();

        if (tab === "pindar") {
          const list = Array.isArray(result?.data?.lenders) ? result.data.lenders : [];
          setApiData(list.map(mapPindar));
        } else {
          setApiData(extractList(result).map(mapCreditCard));
        }
      } catch (error: any) {
        if (error?.name === "AbortError") return;
        console.error(error);
        setApiData([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    // tanpa debounce saat keyword kosong (buka popup / ganti tab)
    const timer = setTimeout(run, keyword ? 500 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, tab, search, isLocalTab]);

  // ganti tab => reset keyword & fokus ke input
  const changeTab = (key: TabKey) => {
    if (key === tab) return;
    setTab(key);
    setSearch("");
    setApiData([]);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  // reset saat popup ditutup
  useEffect(() => {
    if (open) return;
    setTab("pindar");
    setSearch("");
    setApiData([]);
  }, [open]);

  // ESC hanya aktif saat popup terbuka
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const data = isLocalTab ? localResults : apiData;
  const isLoading = !isLocalTab && loading;

  return (
    <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-md flex items-start justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-2xl mt-5 sm:mt-10 bg-white rounded-[2rem] shadow-[0_20px_80px_rgba(0,0,0,0.25)] overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* HEADER */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-red-600 to-red-700"></div>

          <div className="relative p-5 sm:p-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-3xl font-black text-white">{activeTab.title}</h2>
              <p className="text-white/80 mt-1 text-xs sm:text-base">Temukan produk keuangan terbaik & terpercaya</p>
            </div>

            <button onClick={onClose} className="w-11 h-11 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition shrink-0" aria-label="Tutup">
              <FiX size={22} />
            </button>
          </div>

          {/* TABS */}
          <div className="relative px-5 sm:px-6 pb-4 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((t) => {
              const active = t.key === tab;
              return (
                <button
                  key={t.key}
                  onClick={() => changeTab(t.key)}
                  className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-300 ${
                    active ? "bg-white text-red-500 border-white shadow-lg" : "bg-white/15 text-white border-white/20 hover:bg-white/30"
                  }`}>
                  {t.icon}
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* SEARCH */}
        <div className="p-4 sm:p-5 border-b border-gray-100">
          <div className="relative">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-base md:text-lg" />
            <input
              ref={inputRef}
              autoFocus
              type="text"
              placeholder={activeTab.placeholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 sm:h-16 pl-14 pr-5 rounded-2xl border border-gray-200 bg-gray-50 outline-none text-sm sm:text-base focus:ring-4 focus:ring-red-100 focus:border-red-400 focus:bg-white transition-all duration-300"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 border-4 border-red-200 border-t-red-500 rounded-full animate-spin"></div>
              <p className="mt-5 text-gray-500 font-medium text-sm md:text-base">Sedang mencari {activeTab.label.toLowerCase()}...</p>
            </div>
          ) : data.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-20 h-20 rounded-full bg-red-50 mx-auto flex items-center justify-center">
                <FiSearch className="text-red-500 text-2xl md:text-3xl" />
              </div>
              <h3 className="mt-5 text-lg md:text-xl font-black text-gray-800">Tidak Ditemukan</h3>
            </div>
          ) : (
            <div className="space-y-4">
              {data.map((item) => (
                <button
                  key={`${tab}-${item.id}`}
                  onClick={() => {
                    navigate(ROUTES[tab](item.id));
                    onClose();
                  }}
                  className="group w-full p-4 rounded-[1.7rem] border border-gray-100 bg-white hover:border-red-200 hover:bg-red-50/40 hover:shadow-xl transition-all duration-300 text-left">
                  <div className="flex items-center gap-4">
                    {/* IMAGE */}
                    <div className="w-20 h-20 rounded-3xl bg-gray-50 border border-gray-100 p-4 shrink-0 group-hover:scale-105 transition">
                      {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-contain" /> : <FiCreditCard className="w-full h-full text-gray-300" />}
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-black text-gray-800 truncate">{item.title}</h3>
                      {item.subtitle && <p className={`mt-1 text-sm sm:text-base ${tab === "pindar" ? "text-red-500 font-black mt-2" : "text-red-500 font-bold"}`}>{item.subtitle}</p>}
                      {item.extra && <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.extra}</p>}
                    </div>

                    {/* ARROW */}
                    <div className="hidden sm:flex w-11 h-11 rounded-2xl bg-red-100 items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition">→</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPopup;
