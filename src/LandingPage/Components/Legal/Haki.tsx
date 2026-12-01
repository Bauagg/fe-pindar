import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { FileText, Loader2 } from "lucide-react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

const PDF_URL = "/images/dokumen/haki.pdf";

const Haki = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState(false);

  // lebar halaman PDF mengikuti lebar container (responsive)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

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
        <div ref={wrapRef} onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()} className="w-full max-h-[75vh] md:max-h-[80vh] overflow-y-auto rounded-2xl border border-gray-100 bg-gray-50 select-none">
          {error ? (
            <div className="flex flex-col items-center justify-center text-center gap-3 h-[40vh] px-6">
              <FileText className="w-8 h-8 text-red-500" />
              <p className="text-gray-700 text-sm md:text-base">Dokumen tidak dapat dimuat. Silakan coba lagi nanti.</p>
            </div>
          ) : (
            <Document
              file={PDF_URL}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={() => setError(true)}
              loading={
                <div className="flex items-center justify-center gap-2 h-[40vh] text-gray-500 text-sm">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Memuat dokumen...
                </div>
              }>
              {Array.from({ length: numPages }, (_, i) => (
                <div key={i} className="mb-3 last:mb-0 shadow-sm">
                  <Page pageNumber={i + 1} width={width || undefined} renderTextLayer={false} renderAnnotationLayer={false} />
                </div>
              ))}
            </Document>
          )}
        </div>
      </div>
    </div>
  );
};

export default Haki;
