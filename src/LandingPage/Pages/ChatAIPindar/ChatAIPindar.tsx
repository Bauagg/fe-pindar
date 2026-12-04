import { JSX, useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

const CHAT_URL = "https://multifinance.kopdesmerahputih.id/api/chat-pindar";
const HISTORY_LIMIT = 10; // jumlah pesan terakhir yang dikirim sebagai konteks

interface ChatMessage {
  id: number;
  text: string;
  sender: "me" | "bot"; // SESUAIKAN nilai "bot" jika backend memakai nama lain
}

interface ChatResponse {
  reply: string;
  addQuestion?: boolean;
  questionSaved?: boolean;
}

interface Props {
  // opsional: isi kalau kamu punya data lokasi user (province, city, cityId, dst.)
  userInfo?: Record<string, unknown>;
}

const SUGGESTIONS = ["Apa aplikasi pinjaman online yang bagus?", "Apakah data saya aman?", "Bagaimana cek pinjol legal?"];

/* id user anonim, disimpan di browser */
const getUserId = () => {
  try {
    let id = localStorage.getItem("pindar_chat_uid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("pindar_chat_uid", id);
    }
    return id;
  } catch {
    return "anonymous";
  }
};

/* ---------- render markdown ringan (bold + bullet), tanpa library ---------- */
const renderInline = (text: string) => text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>));

const RichText = ({ text }: { text: string }) => {
  const lines = text.split("\n").filter((l) => l.trim() !== "");
  const blocks: JSX.Element[] = [];
  let bullets: string[] = [];

  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="list-disc pl-5 space-y-1.5">
        {bullets.map((b, i) => (
          <li key={i}>{renderInline(b)}</li>
        ))}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((line) => {
    const m = line.match(/^\s*[-*•]\s+(.*)/);
    if (m) bullets.push(m[1]);
    else {
      flush();
      blocks.push(<p key={`p-${blocks.length}`}>{renderInline(line)}</p>);
    }
  });
  flush();

  return <div className="space-y-2">{blocks}</div>;
};

/* ======================= KOMPONEN UTAMA ======================= */
const ChatAIPindar = ({ userInfo }: Props) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // auto scroll ke bawah
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  // fokus input saat dibuka
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  // ESC untuk tutup
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // batalkan request saat komponen dilepas
  useEffect(() => () => abortRef.current?.abort(), []);

  const send = async (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: Date.now(), text, sender: "me" };
    const history = messages.slice(-HISTORY_LIMIT);

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          messages: history,
          userInfo: { id: getUserId(), ...userInfo },
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: ChatResponse = await res.json();

      setMessages((prev) => [...prev, { id: Date.now() + 1, text: data.reply || "Maaf, saya belum bisa menjawab itu.", sender: "bot" }]);
    } catch (err: any) {
      if (err?.name === "AbortError") return;
      console.error(err);
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: "Maaf, terjadi kendala koneksi. Silakan coba lagi.", sender: "bot" }]);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* TOMBOL MELAYANG */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Tutup Halo Pindar" : "Buka Halo Pindar"}
        className="fixed bottom-5 right-5 z-[90] flex items-center gap-2 h-14 pl-4 pr-5 rounded-full bg-gradient-to-r from-red-500 to-red-700 text-white font-bold text-sm shadow-2xl hover:scale-105 transition-all duration-300">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span className="hidden sm:block">{open ? "Tutup" : "Halo Pindar"}</span>
      </button>

      {/* PANEL CHAT */}
      <div
        className={`fixed z-[90] bottom-24 right-3 sm:right-5 w-[calc(100vw-1.5rem)] sm:w-[400px] h-[70vh] max-h-[620px] bg-white rounded-[2rem] shadow-[0_20px_80px_rgba(0,0,0,0.3)] border border-gray-100 overflow-hidden flex flex-col origin-bottom-right transition-all duration-300 ${
          open ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!open}>
        {/* HEADER */}
        <div className="relative px-5 py-4 bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Sparkles size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="font-black text-lg leading-tight">Halo Pindar</h3>
            <p className="text-white/80 text-xs">Tanya apa saja seputar pinjaman & keuangan</p>
          </div>
          <button onClick={() => setOpen(false)} className="ml-auto w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* PESAN */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
          {messages.length === 0 && (
            <div className="text-center pt-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center">
                <Sparkles className="text-red-500" size={28} />
              </div>
              <p className="mt-3 font-black text-gray-800">Halo! Ada yang bisa dibantu?</p>
              <p className="text-gray-500 text-xs mt-1">Pilih pertanyaan di bawah atau ketik sendiri.</p>

              <div className="mt-4 flex flex-col gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="px-4 py-3 rounded-2xl bg-white border border-gray-200 text-sm text-gray-700 text-left hover:border-red-300 hover:bg-red-50 transition">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.sender === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed break-words ${m.sender === "me" ? "bg-red-500 text-white rounded-br-md" : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-md"}`}>
                {m.sender === "me" ? m.text : <RichText text={m.text} />}
              </div>
            </div>
          ))}

          {/* TYPING */}
          {loading && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-white border border-gray-100 shadow-sm flex items-center gap-1.5">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="w-2 h-2 rounded-full bg-red-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* INPUT */}
        <div className="p-3 border-t border-gray-100 bg-white shrink-0">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Tulis pertanyaan..."
              className="flex-1 max-h-28 resize-none px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-sm outline-none focus:ring-4 focus:ring-red-100 focus:border-red-400 focus:bg-white transition-all"
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="w-12 h-12 shrink-0 rounded-2xl bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition disabled:opacity-40 disabled:hover:bg-red-500"
              aria-label="Kirim">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatAIPindar;
