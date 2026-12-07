import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

interface RedirectPopupProps {
  open: boolean;
  onClose: () => void;
  nama: string;
  imageLink: string;
  url: string;
  seconds?: number;
}

const RedirectPopup = ({ open, onClose, nama, imageLink, url, seconds = 6 }: RedirectPopupProps) => {
  const [remaining, setRemaining] = useState(seconds);

  const goToUrl = () => {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    // fallback kalau popup diblokir browser
    if (!win) window.location.href = url;
    onClose();
  };

  // reset hitung mundur setiap popup dibuka
  useEffect(() => {
    if (open) setRemaining(seconds);
  }, [open, seconds]);

  // hitung mundur + redirect otomatis
  useEffect(() => {
    if (!open) return;

    if (remaining <= 0) {
      goToUrl();
      return;
    }

    const timer = setTimeout(() => setRemaining((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, remaining]);

  // tutup dengan tombol ESC + kunci scroll body
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const progress = ((seconds - remaining) / seconds) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/50 backdrop-blur-md font-signika" onClick={onClose}>
      <div className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* garis merah atas */}
        <div className="h-2.5 w-full bg-gradient-to-r from-red-500 via-rose-500 to-red-700" />

        <div className="px-8 pt-8 pb-7 text-center">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gray-100 border border-gray-100 flex items-center justify-center p-3">
            <img src={imageLink} alt={nama} className="w-full h-full object-contain rounded-xl" />
          </div>

          <h3 className="mt-6 text-3xl font-black text-gray-900 uppercase">{nama}</h3>

          <p className="mt-3 text-gray-500 font-medium leading-relaxed">Anda akan dialihkan menuju halaman aplikasi resmi dalam beberapa detik</p>

          {/* progress */}
          <div className="mt-8">
            <div className="h-3.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-700 transition-all duration-1000 ease-linear" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-sm font-semibold text-gray-400">{remaining} detik</p>
          </div>

          <button
            onClick={goToUrl}
            className="mt-7 w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-red-700 text-white font-black text-lg flex items-center justify-center gap-2 shadow-xl shadow-red-500/30 hover:scale-[1.02] transition-all duration-300">
            Lanjutkan Sekarang
            <ExternalLink className="w-5 h-5" />
          </button>

          <button onClick={onClose} className="mt-4 text-sm font-semibold text-gray-400 hover:text-gray-600 transition">
            Batalkan
          </button>
        </div>
      </div>
    </div>
  );
};

export default RedirectPopup;
