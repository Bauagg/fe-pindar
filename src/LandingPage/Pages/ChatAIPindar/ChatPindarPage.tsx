import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, Bot, Send, Sparkles, User, ShieldCheck, MessageCircle, Plus, ArrowUpRight, LoaderCircle, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../../Components/Seo";

const CHAT_URL = "https://multifinance.kopdesmerahputih.id/api/chat-pindar";
const HISTORY_LIMIT = 10;

interface ChatProduct {
  id?: string | number;
  title?: string;
  name?: string;
  lendername?: string;
  description?: string;
  detail_url?: string;
  url?: string;
  link?: string;
  image?: string;
  imageLink?: string;
  imagelink?: string;
  [key: string]: unknown;
}

interface ChatMessage {
  id: number;
  text: string;
  sender: "me" | "bot";
  quickReplies?: string[];
  products?: ChatProduct[];
}

interface ChatResponse {
  success?: boolean;
  type?: string;
  intent?: string | null;
  reply?: string;
  quick_replies?: string[];
  data?: {
    products?: ChatProduct[];
  };
}

interface Props {
  userInfo?: Record<string, unknown>;
}

const SUGGESTIONS = ["Saya ingin mencari pinjaman online", "Bagaimana cara mengajukan kartu kredit?", "Apa saja pilihan PayLater?", "Saya ingin mengajukan KPR", "Informasi pinjaman bank", "Saya ingin mengetahui multifinance"];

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

const getProductTitle = (product: ChatProduct) => product.title || product.name || product.lendername || "Produk Pindar";

const getProductDescription = (product: ChatProduct) => product.description || "";

const getProductImage = (product: ChatProduct) => {
  const image = product.image || product.imageLink || product.imagelink;

  if (typeof image !== "string" || !image) return null;

  if (image.startsWith("https://") || image.startsWith("http://")) {
    return image;
  }

  return `https://backend.pindar.id${image.startsWith("/") ? "" : "/"}${image}`;
};

const getProductUrl = (product: ChatProduct) => {
  const url = product.detail_url || product.url || product.link;

  if (typeof url !== "string" || !url) return null;

  if (url.startsWith("https://") || url.startsWith("http://")) {
    return url;
  }

  if (url.startsWith("/")) return url;

  return null;
};

const renderInline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-bold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={index}>{part}</span>
    )
  );

const RichText = ({ text }: { text: string }) => {
  const lines = text.split("\n").filter((line) => line.trim() !== "");
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flush = () => {
    if (!bullets.length) return;

    blocks.push(
      <ul key={`ul-${blocks.length}`} className="list-disc space-y-1.5 pl-5 marker:text-red-500">
        {bullets.map((item, index) => (
          <li key={index}>{renderInline(item)}</li>
        ))}
      </ul>
    );

    bullets = [];
  };

  lines.forEach((line) => {
    const match = line.match(/^\s*[-*•]\s+(.*)/);

    if (match) {
      bullets.push(match[1]);
    } else {
      flush();

      blocks.push(
        <p key={`p-${blocks.length}`} className="leading-relaxed">
          {renderInline(line)}
        </p>
      );
    }
  });

  flush();

  return <div className="space-y-2.5">{blocks}</div>;
};

const ProductImage = ({ src, alt }: { src: string | null; alt: string }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
        <CreditCard size={23} />
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className="h-14 w-14 shrink-0 rounded-xl bg-gray-50 object-contain p-1" />;
};

const ProductCards = ({ products }: { products: ChatProduct[] }) => {
  if (!products.length) return null;

  return (
    <div className="mt-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Rekomendasi produk</p>

      {products.map((product, index) => {
        const title = getProductTitle(product);
        const description = getProductDescription(product);
        const image = getProductImage(product);
        const url = getProductUrl(product);

        return (
          <div key={product.id ?? index} className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:border-red-200 hover:shadow-md">
            <div className="flex items-center gap-3 p-3">
              <ProductImage src={image} alt={title} />

              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-800">{title}</p>
                {description && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">{description}</p>}
              </div>
            </div>

            {url && (
              <a
                href={url}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center gap-2 border-t border-gray-100 bg-gray-50 px-3 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50">
                Lihat selengkapnya
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
};

const ChatPindarPage = ({ userInfo }: Props) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const send = async (raw?: string) => {
    const text = (raw ?? input).trim();

    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text,
      sender: "me",
    };

    const history = messages.slice(-HISTORY_LIMIT).map((message) => ({
      id: message.id,
      text: message.text,
      sender: message.sender,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          messages: history,
          userInfo: {
            id: getUserId(),
            ...userInfo,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: ChatResponse = await response.json();

      const botMessage: ChatMessage = {
        id: Date.now() + 1,
        text: data.reply || "Maaf, saya belum bisa menjawab pertanyaan tersebut.",
        sender: "bot",
        quickReplies: data.quick_replies || [],
        products: data.data?.products || [],
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;

      console.error("Chat Pindar error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Maaf, sepertinya sedang terjadi kendala koneksi. Silakan coba kembali beberapa saat lagi.",
          sender: "bot",
        },
      ]);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  };

  const resetChat = () => {
    if (loading) return;

    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      <Seo title="Halo Pindar" description="Tanya jawab seputar produk keuangan langsung dengan asisten Pindar Bank. Cepat, praktis, dan tersedia kapan saja." path="/chat-pindar" />

      <div className="min-h-screen bg-[#f8f9fc] text-gray-800">
        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Link to="/" className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-100 bg-white text-gray-600 transition hover:bg-gray-50" aria-label="Kembali ke beranda">
                <ArrowLeft size={20} />
              </Link>

              <div className="relative h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-200">
                <img src="/images/robot-pindar.png" alt="" aria-hidden="true" className="pointer-events-none absolute -top-5 left-1/2 h-[80px] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-md" />
              </div>

              <div>
                <h1 className="text-base font-black leading-tight text-gray-900 sm:text-lg">Halo Pindar</h1>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <p className="text-[11px] font-medium text-gray-500">Pindar Assistant</p>
                </div>
              </div>
            </div>

            <button
              onClick={resetChat}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 sm:px-4 sm:text-sm">
              <Plus size={16} />
              <span className="hidden sm:inline">Percakapan baru</span>
              <span className="sm:hidden">Baru</span>
            </button>
          </div>
        </header>

        {/* MAIN */}
        <main className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1440px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 lg:px-6 lg:py-6 xl:grid-cols-[minmax(0,1fr)_350px] xl:px-8">
          {/* CHAT AREA */}
          <section className="flex min-h-[calc(100vh-72px)] flex-col overflow-hidden bg-white lg:min-h-[calc(100vh-120px)] lg:rounded-3xl lg:border lg:border-gray-100 lg:shadow-sm">
            {/* CHAT TOP INFO */}
            <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 sm:px-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <Sparkles size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-gray-800">Asisten Pindar.id</p>
                <p className="text-[11px] text-gray-400">Siap membantu kebutuhan finansial kamu</p>
              </div>

              <div className="ml-auto hidden items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-[10px] font-bold text-green-600 sm:flex">
                <ShieldCheck size={13} />
                Layanan informasi
              </div>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-y-auto bg-[#fbfbfd] px-4 py-5 sm:px-6 sm:py-7">
              {messages.length === 0 ? (
                <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center py-6">
                  <div className="relative mx-auto mt-4 h-20 w-20 rounded-[28px] bg-gradient-to-br from-red-500 to-red-700 shadow-xl shadow-red-100">
                    <img src="/images/robot-pindar.png" alt="" aria-hidden="true" className="pointer-events-none absolute -top-9 left-1/2 h-[144px] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-lg" />
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">Welcome to Pindar.id</p>

                    <h2 className="mt-2 text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">
                      Halo! Ada yang bisa
                      <span className="text-red-600"> saya bantu?</span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-500">Saya Halo Pindar, asisten virtual Pindar.id. Tanyakan seputar pinjaman online, kartu kredit, pinjaman bank, PayLater, KPR, dan multifinance.</p>
                  </div>

                  <div className="mt-8">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">Mulai dengan pertanyaan</p>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SUGGESTIONS.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => send(suggestion)}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-left text-sm text-gray-600 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
                          <span>{suggestion}</span>
                          <ArrowUpRight size={16} className="shrink-0 text-gray-300 transition group-hover:text-red-500" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="mt-7 text-center text-[11px] text-gray-400">Pilih pertanyaan di atas atau ketik pertanyaan kamu sendiri.</p>
                </div>
              ) : (
                <div className="mx-auto max-w-3xl space-y-6">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex gap-2.5 sm:gap-3 ${message.sender === "me" ? "flex-row-reverse" : "flex-row"}`}>
                      {/* AVATAR */}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${message.sender === "me" ? "bg-gray-100 text-gray-500" : "bg-gradient-to-br from-red-500 to-red-700 text-white shadow-md shadow-red-100"}`}>
                        {message.sender === "me" ? <User size={18} /> : <Bot size={20} />}
                      </div>

                      {/* MESSAGE */}
                      <div className={`min-w-0 max-w-[88%] sm:max-w-[82%] ${message.sender === "me" ? "text-right" : "text-left"}`}>
                        <p className="mb-1.5 px-1 text-[10px] font-bold text-gray-400">{message.sender === "me" ? "Kamu" : "Halo Pindar"}</p>

                        <div
                          className={`inline-block rounded-2xl px-4 py-3.5 text-left text-sm leading-relaxed shadow-sm sm:px-5 ${
                            message.sender === "me" ? "rounded-tr-md bg-gradient-to-br from-red-500 to-red-600 text-white" : "rounded-tl-md border border-gray-100 bg-white text-gray-700"
                          }`}>
                          {message.sender === "me" ? <p className="whitespace-pre-wrap">{message.text}</p> : <RichText text={message.text} />}

                          {message.sender === "bot" && message.products?.length ? <ProductCards products={message.products} /> : null}
                        </div>

                        {/* QUICK REPLIES */}
                        {message.sender === "bot" && message.quickReplies && message.quickReplies.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {message.quickReplies.map((reply, index) => (
                              <button
                                key={`${message.id}-${index}`}
                                onClick={() => send(reply)}
                                disabled={loading}
                                className="rounded-full border border-red-100 bg-white px-3.5 py-2 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50 disabled:opacity-40">
                                {reply}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* TYPING INDICATOR */}
                  {loading && (
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white">
                        <Bot size={20} />
                      </div>

                      <div className="rounded-2xl rounded-tl-md border border-gray-100 bg-white px-5 py-4 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          {[0, 150, 300].map((delay) => (
                            <span key={delay} className="h-2 w-2 animate-bounce rounded-full bg-red-400" style={{ animationDelay: `${delay}ms` }} />
                          ))}
                          <span className="ml-2 text-xs text-gray-400">Pindar sedang mengetik...</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* INPUT */}
            <div className="border-t border-gray-100 bg-white p-3 sm:p-5">
              <div className="mx-auto max-w-3xl">
                <div className="flex items-end gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2 transition focus-within:border-red-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-red-50">
                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Tulis pertanyaan kamu di sini..."
                    disabled={loading}
                    className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-3 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 disabled:opacity-50"
                  />

                  <button
                    onClick={() => send()}
                    disabled={!input.trim() || loading}
                    aria-label="Kirim pesan"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg shadow-red-100 transition hover:scale-105 hover:shadow-red-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100">
                    {loading ? <LoaderCircle size={19} className="animate-spin" /> : <Send size={18} />}
                  </button>
                </div>

                <p className="mt-2 text-center text-[10px] text-gray-400">Halo Pindar hanya memberikan informasi seputar layanan Pindar.id. Pastikan kamu memeriksa kembali informasi sebelum mengambil keputusan finansial.</p>
              </div>
            </div>
          </section>

          {/* SIDEBAR DESKTOP */}
          <aside className="hidden space-y-5 lg:block">
            <div className="relative mt-10 rounded-3xl bg-gradient-to-br from-red-500 via-red-600 to-red-800 p-6 text-white shadow-xl shadow-red-100">
              <img src="/images/robot-pindar.png" alt="" aria-hidden="true" className="pointer-events-none absolute -top-12 right-4 h-[170px] w-auto max-w-none object-contain drop-shadow-lg" />

              <h3 className="max-w-[50%] text-xl font-black">Kenalan dengan Halo Pindar</h3>

              <p className="mt-2 text-sm leading-relaxed text-white/80">Asisten virtual yang membantu kamu memahami berbagai layanan keuangan di Pindar.id.</p>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-semibold">
                <ShieldCheck size={16} />
                Informasi layanan Pindar.id
              </div>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-black text-gray-800">Layanan Pindar.id</h3>
              <p className="mt-1 text-xs text-gray-400">Kamu bisa bertanya tentang layanan berikut.</p>

              <div className="mt-4 space-y-2">
                {[
                  { label: "Pinjaman Online", icon: "💳" },
                  { label: "Kartu Kredit", icon: "💳" },
                  { label: "Pinjaman Bank", icon: "🏦" },
                  { label: "PayLater", icon: "🛍️" },
                  { label: "KPR Rumah", icon: "🏠" },
                  { label: "Multifinance", icon: "🚗" },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => send(item.label)}
                    disabled={loading}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-gray-600 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-lg">{item.icon}</span>
                    {item.label}
                    <ArrowUpRight size={15} className="ml-auto text-gray-300" />
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageCircle size={18} className="text-red-500" />
                <h3 className="font-black text-gray-800">Tips menggunakan chat</h3>
              </div>

              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-gray-500">
                <li className="flex gap-2">
                  <span className="font-bold text-red-500">01.</span>
                  Tanyakan layanan yang ingin kamu ketahui.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-red-500">02.</span>
                  Sebutkan kebutuhanmu agar jawaban lebih relevan.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-red-500">03.</span>
                  Gunakan tombol rekomendasi untuk melanjutkan percakapan.
                </li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </>
  );
};

export default ChatPindarPage;
