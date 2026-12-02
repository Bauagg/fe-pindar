import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const IMAGES = [
  { src: "/images/dokumen/haki1.jpg", title: "Dokumen HAKI 1" },
  { src: "/images/dokumen/haki2.jpg", title: "Dokumen HAKI 2" },
];

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const clamp = (v: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, v));

/* ======================= MODAL VIEWER ======================= */
interface ViewerProps {
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}

const ImageViewer = ({ index, onClose, onChange }: ViewerProps) => {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ dist: number; scale: number } | null>(null);
  const dragStart = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const wasPinch = useRef(false);

  const total = IMAGES.length;
  const current = IMAGES[index];

  const reset = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const zoomTo = useCallback((next: number) => {
    const s = clamp(next);
    setScale(s);
    if (s === 1) setPos({ x: 0, y: 0 });
  }, []);

  const goNext = useCallback(() => onChange((index + 1) % total), [index, total, onChange]);
  const goPrev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange]);

  // reset zoom saat ganti gambar
  useEffect(() => {
    reset();
  }, [index, reset]);

  // kunci scroll body saat modal terbuka
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "+" || e.key === "=") zoomTo(scale + 0.5);
      else if (e.key === "-") zoomTo(scale - 0.5);
      else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onClose, reset, scale, zoomTo]);

  /* ---------- pointer: geser (drag), pinch, swipe ---------- */
  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchStart.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale };
      wasPinch.current = true;
    } else {
      wasPinch.current = false;
      dragStart.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
      setDragging(true);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      zoomTo(pinchStart.current.scale * (dist / pinchStart.current.dist));
    } else if (pointers.current.size === 1 && scale > 1) {
      setPos({
        x: dragStart.current.px + (e.clientX - dragStart.current.x),
        y: dragStart.current.py + (e.clientY - dragStart.current.y),
      });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.delete(e.pointerId);
    pinchStart.current = null;

    // swipe kiri/kanan untuk pindah gambar (hanya saat tidak di-zoom)
    if (pointers.current.size === 0) {
      setDragging(false);
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      if (!wasPinch.current && scale === 1 && Math.abs(dx) > 80 && Math.abs(dy) < 60) {
        dx < 0 ? goNext() : goPrev();
      }
    } else if (pointers.current.size === 1) {
      // lanjut drag dengan jari yang tersisa setelah pinch
      const [p] = Array.from(pointers.current.values());
      dragStart.current = { x: p.x, y: p.y, px: pos.x, py: pos.y };
    }
  };

  const onWheel = (e: React.WheelEvent) => {
    zoomTo(scale + (e.deltaY < 0 ? 0.25 : -0.25));
  };

  const onDoubleClick = () => {
    if (scale > 1) reset();
    else zoomTo(2.5);
  };

  const btn = "w-10 h-10 rounded-xl bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition disabled:opacity-30 disabled:hover:bg-white/10";

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col select-none" role="dialog" aria-modal="true" aria-label={current.title}>
      {/* TOP BAR */}
      <div className="flex items-center justify-between gap-3 px-4 md:px-6 py-3 text-white">
        <div className="min-w-0">
          <p className="font-bold text-sm md:text-base truncate">{current.title}</p>
          <p className="text-xs text-white/60">
            {index + 1} / {total}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => zoomTo(scale - 0.5)} disabled={scale <= MIN_SCALE} className={btn} aria-label="Perkecil">
            <ZoomOut size={18} />
          </button>
          <span className="hidden sm:block w-14 text-center text-sm font-semibold tabular-nums">{Math.round(scale * 100)}%</span>
          <button onClick={() => zoomTo(scale + 0.5)} disabled={scale >= MAX_SCALE} className={btn} aria-label="Perbesar">
            <ZoomIn size={18} />
          </button>
          <button onClick={reset} disabled={scale === 1} className={btn} aria-label="Reset">
            <RotateCcw size={18} />
          </button>
          <button onClick={onClose} className={`${btn} bg-red-500 hover:bg-red-600 ml-1`} aria-label="Tutup">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* STAGE */}
      <div
        className="relative flex-1 overflow-hidden flex items-center justify-center"
        style={{ touchAction: "none", cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        onDoubleClick={onDoubleClick}
        onContextMenu={(e) => e.preventDefault()}>
        <img
          key={current.src}
          src={current.src}
          alt={current.title}
          draggable={false}
          className="max-w-full max-h-full object-contain will-change-transform"
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transition: dragging ? "none" : "transform 0.2s ease-out",
          }}
        />

        {/* PREV / NEXT */}
        {total > 1 && (
          <>
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onClick={goPrev}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition"
              aria-label="Sebelumnya">
              <ChevronLeft size={26} />
            </button>
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onClick={goNext}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-md transition"
              aria-label="Berikutnya">
              <ChevronRight size={26} />
            </button>
          </>
        )}
      </div>

      {/* THUMBNAILS + HINT */}
      <div className="px-4 py-3 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          {IMAGES.map((img, i) => (
            <button
              key={img.src}
              onClick={() => onChange(i)}
              className={`w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 transition ${i === index ? "border-red-500 scale-105" : "border-white/20 opacity-60 hover:opacity-100"}`}>
              <img src={img.src} alt={img.title} draggable={false} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
        <p className="text-[11px] md:text-xs text-white/50 text-center">Scroll / cubit untuk zoom • Klik dua kali untuk perbesar • Seret untuk menggeser</p>
      </div>
    </div>
  );
};

/* ======================= HALAMAN HAKI ======================= */
const Haki = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="print:hidden">
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">
          <FileText className="w-6 h-6 text-red-500" />
        </div>

        <div>
          <h2 className="text-xl md:text-3xl font-black text-gray-800">HAKI</h2>
          <p className="mt-2 text-gray-500 text-xs md:text-base">Dokumen Hak Kekayaan Intelektual Pindar</p>
        </div>
      </div>

      {/* DOCUMENT CARD */}
      <div className="bg-white border border-gray-100 rounded-[2rem] shadow-lg p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6" onContextMenu={(e) => e.preventDefault()}>
          {IMAGES.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActiveIndex(i)}
              className="group relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm hover:shadow-xl transition-all duration-300 text-left select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-red-300">
              <img src={img.src} alt={img.title} loading="lazy" draggable={false} className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]" />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                <span className="text-white text-sm font-semibold">{img.title}</span>
                <span className="w-9 h-9 rounded-full bg-white/90 text-red-500 flex items-center justify-center">
                  <Maximize2 size={16} />
                </span>
              </div>

              {/* BADGE (selalu terlihat di mobile yang tidak punya hover) */}
              <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-red-500 shadow-md flex items-center justify-center md:hidden">
                <ZoomIn size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {activeIndex !== null && <ImageViewer index={activeIndex} onChange={setActiveIndex} onClose={() => setActiveIndex(null)} />}
    </div>
  );
};

export default Haki;
