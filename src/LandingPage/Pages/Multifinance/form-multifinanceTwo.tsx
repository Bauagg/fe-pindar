// pages/MultiFinanceFullForm.tsx

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, Banknote, Check, CheckCircle2, FileText, Home, Info, Loader2, MapPin, Phone, Play, Repeat, ShieldCheck, Tag, User, X } from "lucide-react";
import PhoneUsedModal from "./PhoneUseModal";
import { submitApplication, type FormState, type Layanan } from "./multifinanceApi";

/* =========================================
   SHARED (dipertahankan supaya import dari file lain tidak putus)
========================================== */

export const emptyForm: FormState = {
  nama: "",
  telepon: "",
  usia: "",
  alamat: "",
  tipe_pemohon: "",
  layanan: "",
  kepemilikan: "",
  jenis_surat: "",
  jenis: "",
  merek: "",
  tipe: "",
  tahun: "",
  transmisi: "",
  status_pembiayaan: "",
  leasing_asal: "",
};

export const layananList = [
  { value: "Jaminkan BPKB", desc: "Dana cepat dengan jaminan BPKB, kendaraan tetap dipakai.", icon: FileText },
  { value: "Jaminkan SHM", desc: "Dana dengan jaminan sertifikat hak milik.", icon: Home },
  { value: "Beli Kendaraan (Second)", desc: "Beli mobil atau motor (Second) dengan harga terbaik.", icon: Tag },
  { value: "Take Over Kendaraan", desc: "Pindahkan cicilan kendaraan ke tenor dan bunga lebih ringan.", icon: Repeat },
] as const;

const LAYANAN_NOTE: Record<string, string> = {
  "Jaminkan BPKB": "Syarat tahun: mobil min. 2007, motor min. 2016.",
  "Jaminkan SHM": "Hanya menerima SHM. Wilayah Jabodetabek, Bandung, Surabaya.",
  "Take Over Kendaraan": "Untuk kendaraan yang masih dalam cicilan leasing. Syarat tahun: mobil min. 2007, motor min. 2016.",
};

// Deteksi error "nomor telepon sudah terdaftar" dari BE (HTTP 422, errors.applicant_phone).
export const isPhoneUsedError = (err: unknown): boolean => {
  const e = err as any;

  // submitApplication melempar Error yang membawa `errors` dari response validasi BE
  const phoneMsgs: unknown = e?.errors?.applicant_phone ?? e?.response?.data?.errors?.applicant_phone;
  if (Array.isArray(phoneMsgs) && phoneMsgs.some((m) => /sudah|terdaftar|digunakan/i.test(String(m)))) return true;

  const msg = err instanceof Error ? err.message : "";
  return /nomor telepon.*(sudah|terdaftar)/i.test(msg);
};

/* =========================================
   KONFIGURASI
========================================== */

const SHM_TERMS = [
  { icon: ShieldCheck, label: "Jaminan", value: "Hanya menerima SHM" },
  { icon: MapPin, label: "Wilayah", value: "Jabodetabek, Bandung, dan Surabaya" },
  { icon: Banknote, label: "NJOP", value: "Minimal Rp 750 juta" },
];

const PHONE_RE = /^(\+62|62|0)8[1-9][0-9]{7,10}$/;

// Nilai harus sama persis dengan tipe di multifinanceApi.ts (TipePemohon).
const OPTIONS = {
  tipe_pemohon: ["Individu", "Perusahaan"],
  jenis: ["Mobil", "Motor"],
};

const YEARS = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

const MIN_YEAR: Record<string, number> = {
  Motor: 2016,
  Mobil: 2007,
};

// Layanan yang punya batas minimal tahun kendaraan (sesuaikan dengan value di layananList)
const LAYANAN_BATAS_TAHUN = ["Jaminkan BPKB", "Take Over Kendaraan"];

const getMinYear = (layanan: string, jenis: string): number | undefined => (LAYANAN_BATAS_TAHUN.includes(layanan) ? MIN_YEAR[jenis] : undefined);

const getYearOptions = (layanan: string, jenis: string) => {
  const min = getMinYear(layanan, jenis);
  return min ? YEARS.filter((y) => Number(y) >= min) : YEARS;
};

// Field yang divalidasi (data diri + layanan + data kendaraan)
const FIELDS: (keyof FormState)[] = ["nama", "telepon", "usia", "alamat", "tipe_pemohon", "layanan", "jenis", "tahun"];

/* =========================================
   KOMPONEN KECIL
========================================== */

// Ganti dengan ID video kamu. Contoh: https://youtu.be/abc123XYZ  ->  "abc123XYZ"
const YOUTUBE_ID = "YeTYZ3JhbfY";

const VideoPromo = ({ onOpen }: { onOpen: () => void }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label="Putar video panduan pengisian formulir"
    className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-red-900 text-left shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-red-100">
    <img
      src={`https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
      alt=""
      className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
      onError={(e) => (e.currentTarget.style.display = "none")}
    />
    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

    <span className="absolute inset-0 flex items-center justify-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-xl ring-8 ring-white/20 transition group-hover:scale-110">
        <Play className="h-7 w-7 translate-x-0.5 fill-current" />
      </span>
    </span>

    <span className="absolute inset-x-0 bottom-0 p-4">
      <span className="block text-sm font-black text-white">TONTON DULU SEBELUM MENGAJUKAN!</span>
      <span className="block text-xs text-white/80">Banyak yang ditolak karena hal sepele. Cek di video ini · ketuk untuk memutar</span>
    </span>
  </button>
);

const baseInput = "w-full rounded-2xl border bg-gray-50 py-3.5 text-sm sm:text-base text-gray-800 placeholder-gray-400 outline-none transition focus:bg-white focus:ring-4";
const stateInput = (hasError?: boolean) => (hasError ? "border-red-400 focus:ring-red-100" : "border-gray-200 focus:border-red-400 focus:ring-red-100");

type FieldWrapProps = { id: string; label: string; required?: boolean; error?: string; hint?: string; className?: string; children: React.ReactNode };

const FieldWrap = ({ id, label, required, error, hint, className = "", children }: FieldWrapProps) => (
  <div data-invalid={error ? "true" : "false"} className={className}>
    <label htmlFor={id} className="block mb-2 text-sm font-bold text-gray-800">
      {label}
      {required ? <span className="text-red-500"> *</span> : <span className="text-xs font-semibold text-gray-400"> (opsional)</span>}
    </label>
    {children}
    {hint && !error && <p className="mt-1.5 text-xs text-gray-400">{hint}</p>}
    {error && <p className="mt-1.5 text-xs sm:text-sm text-red-500 font-semibold">{error}</p>}
  </div>
);

type TextInputProps = {
  id: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  icon?: React.ElementType;
  hasError?: boolean;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
};

const TextInput = ({ id, value, onChange, onBlur, placeholder, icon: Icon, hasError, type = "text", inputMode }: TextInputProps) => (
  <div className="relative">
    {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-400" />}
    <input id={id} type={type} inputMode={inputMode} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} placeholder={placeholder} className={`${baseInput} ${Icon ? "pl-12 pr-4" : "px-4"} ${stateInput(hasError)}`} />
  </div>
);

type SelectInputProps = { id: string; value: string; onChange: (v: string) => void; onBlur?: () => void; options: string[]; placeholder: string; hasError?: boolean };

const SelectInput = ({ id, value, onChange, onBlur, options, placeholder, hasError }: SelectInputProps) => (
  <select id={id} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} className={`${baseInput} px-4 ${stateInput(hasError)} ${value ? "" : "text-gray-400"}`}>
    <option value="">{placeholder}</option>
    {options.map((o) => (
      <option key={o} value={o} className="text-gray-800">
        {o}
      </option>
    ))}
  </select>
);

const SectionTitle = ({ title, desc }: { title: string; desc?: string }) => (
  <div className="border-b border-gray-100 pb-2">
    <h3 className="text-base sm:text-lg font-black text-gray-900">{title}</h3>
    {desc && <p className="mt-0.5 text-xs sm:text-sm text-gray-500">{desc}</p>}
  </div>
);

/* =========================================
   FORM (HANYA DATA DIRI -> LANGSUNG POPUP KONFIRMASI)
========================================== */

type Props = {
  active: boolean;
  onBackToSimple?: () => void;
};

const MultiFinanceFullFormTwo = ({ active }: Props) => {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<FormState>(emptyForm);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Popup
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [phoneUsedOpen, setPhoneUsedOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  // Proses kirim
  const [agree, setAgree] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [refNumber, setRefNumber] = useState("");
  const [usedPhone, setUsedPhone] = useState("");
  const [shmInfoOpen, setShmInfoOpen] = useState(false);
  const setField = (key: keyof FormState, value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  const touch = (key: keyof FormState) => setTouched((t) => ({ ...t, [key]: true }));

  const handleLayanan = (v: Layanan) => {
    setForm((prev) => {
      const min = getMinYear(v, prev.jenis);
      return {
        ...prev,
        layanan: v,
        tahun: min && prev.tahun && Number(prev.tahun) < min ? "" : prev.tahun,
      };
    });
    touch("layanan");
    if (v === "Jaminkan SHM") setShmInfoOpen(true);
  };

  const handleJenis = (v: string) => {
    setForm((prev) => {
      const min = getMinYear(prev.layanan, v);
      return {
        ...prev,
        jenis: v as FormState["jenis"], // <- ini yang diubah
        tahun: min && prev.tahun && Number(prev.tahun) < min ? "" : prev.tahun,
      };
    });
  };
  /* ---------- Validasi ---------- */

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    const usia = Number(form.usia);

    if (form.nama.trim().length < 3) e.nama = "Isi nama lengkap sesuai KTP (minimal 3 huruf).";

    if (!PHONE_RE.test(form.telepon.replace(/[\s-]/g, ""))) e.telepon = "Gunakan nomor aktif, contoh: 081234567890";
    else if (usedPhone && form.telepon === usedPhone) e.telepon = "Nomor ini sudah terdaftar. Gunakan nomor lain atau hubungi admin.";

    if (!form.usia || !Number.isInteger(usia) || usia < 17 || usia > 80) e.usia = "Isi usia yang valid (17–80 tahun).";
    if (!form.alamat.trim()) e.alamat = "Isi Kota/Kabupaten.";
    if (!form.tipe_pemohon) e.tipe_pemohon = "Pilih tipe pemohon.";
    if (!form.layanan) e.layanan = "Pilih layanan yang kamu butuhkan.";

    // Data kendaraan: wajib untuk semua layanan kecuali SHM
    if (form.layanan && form.layanan !== "Jaminkan SHM") {
      if (!form.jenis) e.jenis = "Pilih jenis kendaraan.";

      if (!form.tahun) e.tahun = "Pilih tahun kendaraan.";
      else {
        const min = getMinYear(form.layanan, form.jenis);
        if (min && Number(form.tahun) < min) e.tahun = `Untuk ${form.jenis.toLowerCase()}, tahun minimal ${min}.`;
      }
    }

    return e;
  }, [form, usedPhone]);

  const isSHM = form.layanan === "Jaminkan SHM";
  const needsVehicle = !!form.layanan && !isSHM;

  const isValid = Object.keys(errors).length === 0;

  const err = (k: keyof FormState) => (touched[k] ? errors[k] : undefined);

  /* ---------- Efek ---------- */

  useEffect(() => {
    document.body.style.overflow = openConfirm || openSuccess || phoneUsedOpen || videoOpen || shmInfoOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openConfirm, openSuccess, phoneUsedOpen, videoOpen, shmInfoOpen]);

  useEffect(() => {
    if (!shmInfoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShmInfoOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shmInfoOpen]);

  // Tutup popup video dengan tombol Esc
  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVideoOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  /* ---------- Submit ---------- */

  const scrollToInvalid = () => {
    setTimeout(() => document.querySelector<HTMLElement>('#full-form [data-invalid="true"]')?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  // Klik "Ajukan Sekarang": validasi, lalu langsung tampilkan popup konfirmasi
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched((t) => ({ ...t, ...Object.fromEntries(FIELDS.map((k) => [k, true])) }));

    if (!isValid) {
      scrollToInvalid();
      return;
    }

    window.fbq?.("track", "InitiateCheckout", { content_name: "Form Multi Finance" });
    setAgree(false);
    setSubmitError("");
    setOpenConfirm(true);
  };

  const handleConfirm = async () => {
    if (submitting) return;
    setSubmitError("");
    setSubmitting(true);

    try {
      const result = await submitApplication({
        ...form,
        nama: form.nama.trim(),
        alamat: form.alamat.trim(),
        jenis: needsVehicle ? form.jenis : "",
        tahun: needsVehicle ? form.tahun : "",
      });

      setRefNumber(result.applicationNumber);
      window.fbq?.("track", "Lead", { content_name: "Multi Finance", content_category: "Multi Finance" }, { eventID: result.applicationNumber });

      setOpenConfirm(false);
      setOpenSuccess(true);
    } catch (e) {
      if (isPhoneUsedError(e)) {
        setUsedPhone(form.telepon);
        setTouched((t) => ({ ...t, telepon: true }));
        setOpenConfirm(false);
        setPhoneUsedOpen(true);
        return;
      }

      setSubmitError(e instanceof Error ? e.message : "Pengajuan gagal dikirim. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  // Nomor sudah terdaftar -> fokus ke kolom telepon
  const handleClosePhoneUsed = () => {
    setPhoneUsedOpen(false);

    setTimeout(() => {
      const el = document.getElementById("full-telepon");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
    }, 100);
  };

  const handleFinish = () => {
    setOpenSuccess(false);
    setForm(emptyForm);
    setTouched({});
    setUsedPhone("");
    navigate("/multi-finance");
  };

  const summary = [
    { label: "Nama sesuai KTP", value: form.nama },
    { label: "Nomor Telepon", value: form.telepon },
    { label: "Usia", value: form.usia ? `${form.usia} tahun` : "" },
    { label: "Tipe Pemohon", value: form.tipe_pemohon },
    { label: "Kota/Kabupaten", value: form.alamat },
    { label: "Layanan", value: form.layanan },
    { label: "Jenis Kendaraan", value: needsVehicle ? form.jenis : "" },
    { label: "Tahun Kendaraan", value: needsVehicle ? form.tahun : "" },
  ].filter((s) => s.value);

  return (
    <>
      <form ref={formRef} id="full-form" onSubmit={handleSubmit} noValidate className={`scroll-mt-28 space-y-8 p-5 sm:p-8 ${active ? "" : "hidden"}`}>
        <VideoPromo onOpen={() => setVideoOpen(true)} />

        {/* INFO */}
        <div className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-black text-emerald-800">Isi data diri, tim kami yang lanjutkan</p>
            <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-emerald-700">Cukup isi data diri di bawah ini. Setelah terkirim, tim kami akan menghubungi kamu untuk melengkapi proses pengajuan.</p>
          </div>
        </div>

        {/* DATA DIRI */}
        <section className="space-y-5">
          <SectionTitle title="Data Diri" desc="Isi data diri kamu dengan benar." />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FieldWrap id="full-nama" label="Nama sesuai KTP" required error={err("nama")} className="sm:col-span-2">
              <TextInput id="full-nama" icon={User} value={form.nama} onChange={(v) => setField("nama", v)} onBlur={() => touch("nama")} placeholder="Contoh: Budi Santoso" hasError={!!err("nama")} />
            </FieldWrap>

            <FieldWrap id="full-telepon" label="Nomor Telepon / WhatsApp" required error={err("telepon")}>
              <TextInput id="full-telepon" icon={Phone} type="tel" inputMode="tel" value={form.telepon} onChange={(v) => setField("telepon", v)} onBlur={() => touch("telepon")} placeholder="081234567890" hasError={!!err("telepon")} />
            </FieldWrap>

            <FieldWrap id="full-usia" label="Usia" required error={err("usia")}>
              <TextInput id="full-usia" type="number" inputMode="numeric" value={form.usia} onChange={(v) => setField("usia", v)} onBlur={() => touch("usia")} placeholder="Contoh: 35" hasError={!!err("usia")} />
            </FieldWrap>

            <FieldWrap id="full-tipe_pemohon" label="Tipe Pemohon" required error={err("tipe_pemohon")} className="sm:col-span-2">
              <SelectInput
                id="full-tipe_pemohon"
                value={form.tipe_pemohon}
                onChange={(v) => setField("tipe_pemohon", v)}
                onBlur={() => touch("tipe_pemohon")}
                options={OPTIONS.tipe_pemohon}
                placeholder="Pilih tipe pemohon"
                hasError={!!err("tipe_pemohon")}
              />
            </FieldWrap>

            <FieldWrap id="full-alamat" label="Kota/Kabupaten" required error={err("alamat")} className="sm:col-span-2">
              <textarea
                id="full-alamat"
                rows={3}
                value={form.alamat}
                onChange={(e) => setField("alamat", e.target.value)}
                onBlur={() => touch("alamat")}
                placeholder="Masukkan Kota/Kabupaten"
                className={`${baseInput} px-4 resize-none ${stateInput(!!err("alamat"))}`}
              />
            </FieldWrap>
          </div>
        </section>

        {/* LAYANAN */}
        <section className="space-y-4">
          <SectionTitle title="Layanan" desc="Pilih layanan yang kamu butuhkan." />

          <div data-invalid={err("layanan") ? "true" : "false"}>
            <div role="radiogroup" aria-label="Pilih layanan" className="space-y-3">
              {layananList.map((l) => {
                const Icon = l.icon;
                const on = form.layanan === l.value;
                const note = LAYANAN_NOTE[l.value];

                return (
                  <button
                    type="button"
                    key={l.value}
                    role="radio"
                    aria-checked={on}
                    onClick={() => handleLayanan(l.value)}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-100 ${
                      on ? "border-red-500 bg-red-50 shadow-md" : "border-gray-200 bg-white hover:border-red-300"
                    }`}>
                    {/* Kotak ceklist */}
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${on ? "border-red-600 bg-red-600 text-white" : "border-gray-300 bg-white"}`}>
                      {on && <Check className="h-4 w-4" strokeWidth={3} />}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 shrink-0 ${on ? "text-red-600" : "text-red-400"}`} />
                        <span className="text-sm font-black text-gray-900 sm:text-base">{l.value}</span>
                      </span>

                      <span className="mt-1 block text-xs text-gray-600 sm:text-sm">{l.desc}</span>

                      {note && (
                        <span className={`mt-2.5 flex gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold leading-relaxed sm:text-xs ${on ? "bg-white text-red-700" : "bg-gray-50 text-gray-500"}`}>
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          {note}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {err("layanan") && <p className="mt-1.5 text-xs sm:text-sm text-red-500 font-semibold">{err("layanan")}</p>}

            {isSHM && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="flex items-center gap-2 text-sm font-black text-amber-800">
                  <Info className="h-4 w-4" />
                  Syarat & Ketentuan SHM
                </p>
                <ul className="mt-3 space-y-2">
                  {SHM_TERMS.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-start gap-2.5 text-xs leading-relaxed text-amber-900 sm:text-sm">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>
                        <span className="font-bold">{label}:</span> {value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* DATA KENDARAAN (tampil untuk layanan selain SHM) */}
        {needsVehicle && (
          <section className="space-y-5">
            <SectionTitle title="Data Kendaraan" desc="Isi sesuai kendaraan yang dijaminkan atau dibeli." />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldWrap id="full-jenis" label="Jenis Kendaraan" required error={err("jenis")}>
                <SelectInput id="full-jenis" value={form.jenis} onChange={handleJenis} onBlur={() => touch("jenis")} options={OPTIONS.jenis} placeholder="Pilih jenis" hasError={!!err("jenis")} />
              </FieldWrap>

              <FieldWrap id="full-tahun" label="Tahun Kendaraan" required error={err("tahun")} hint={getMinYear(form.layanan, form.jenis) ? `${form.jenis} minimal tahun ${getMinYear(form.layanan, form.jenis)}.` : undefined}>
                <SelectInput id="full-tahun" value={form.tahun} onChange={(v) => setField("tahun", v)} onBlur={() => touch("tahun")} options={getYearOptions(form.layanan, form.jenis)} placeholder="Pilih tahun" hasError={!!err("tahun")} />
              </FieldWrap>
            </div>
          </section>
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-red-200 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300">
          Ajukan Sekarang
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </form>

      {/* POPUP: VIDEO */}
      {videoOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Video panduan pengisian formulir">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setVideoOpen(false)} />

          <div className="relative w-full max-w-3xl animate-[popIn_.3s_ease]">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Tutup video"
              className="absolute -top-12 right-0 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-white hover:bg-white/20">
              <X className="h-4 w-4" />
              Tutup
            </button>

            <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
              <iframe src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`} title="Video panduan pengisian formulir" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
            </div>
          </div>
        </div>
      )}

      {/* POPUP: SYARAT & KETENTUAN SHM */}
      {shmInfoOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="shm-info-title">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShmInfoOpen(false)} />

          <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-2xl animate-[popIn_.3s_ease]">
            <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-red-600 via-red-500 to-red-700 px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
                  <Home className="h-6 w-6" />
                </div>
                <div>
                  <h3 id="shm-info-title" className="text-lg font-black sm:text-xl">
                    Syarat & Ketentuan SHM
                  </h3>
                  <p className="text-xs text-white/90 sm:text-sm">Cek dulu sebelum lanjut ya.</p>
                </div>
              </div>
              <button onClick={() => setShmInfoOpen(false)} aria-label="Tutup" className="rounded-lg p-1 hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <ul className="space-y-3">
                {SHM_TERMS.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-gray-500">{label}</span>
                      <span className="block text-sm font-black text-gray-900 sm:text-base">{value}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setShmInfoOpen(false)}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-red-500 to-red-600 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] sm:text-base">
                Saya Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP: PERNYATAAN & CROSS CHECK */}
      {openConfirm && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="full-confirm-title">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !submitting && setOpenConfirm(false)} />
          <div className="relative bg-white w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl animate-[popIn_.3s_ease]">
            <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-700 px-6 py-5 text-white flex items-start justify-between gap-4 rounded-t-[2rem]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h3 id="full-confirm-title" className="text-lg sm:text-xl font-black">
                    Periksa Data Kamu
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90">Pastikan tidak ada salah ketik sebelum dikirim.</p>
                </div>
              </div>
              <button onClick={() => setOpenConfirm(false)} disabled={submitting} aria-label="Tutup" className="p-1 rounded-lg hover:bg-white/20">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <dl className="divide-y divide-gray-100 rounded-2xl border border-gray-100">
                {summary.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                    <dt className="text-gray-500 font-semibold">{s.label}</dt>
                    <dd className="text-gray-900 font-bold text-right break-words">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <label className="mt-5 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-100 p-4 cursor-pointer">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 w-5 h-5 accent-red-600" />
                <span className="text-sm text-gray-700 leading-relaxed">Saya menyatakan bahwa data di atas benar dan sesuai dokumen asli, serta setuju dihubungi oleh pihak multi finance untuk proses pengajuan.</span>
              </label>

              {submitError && (
                <div role="alert" className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {submitError}
                </div>
              )}

              <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3">
                <button onClick={() => setOpenConfirm(false)} disabled={submitting} className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-700 font-bold text-sm sm:text-base hover:bg-gray-50 disabled:opacity-50">
                  Periksa Lagi
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={!agree || submitting}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Mengirim...
                    </>
                  ) : submitError ? (
                    "Coba Kirim Lagi"
                  ) : (
                    "Ya, Kirim Pengajuan"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* POPUP: NOMOR TELEPON SUDAH TERDAFTAR */}
      <PhoneUsedModal open={phoneUsedOpen} onClose={handleClosePhoneUsed} phone={usedPhone} name={form.nama.trim()} />

      {/* POPUP: BERHASIL */}
      {openSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="full-success-title">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative bg-white w-full max-w-md rounded-[2rem] shadow-2xl p-6 sm:p-10 text-center animate-[popIn_.3s_ease]">
            <div className="relative w-24 h-24 mx-auto">
              <span className="absolute inset-0 rounded-full bg-green-200 animate-ping motion-reduce:animate-none opacity-60"></span>
              <div className="relative w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-14 h-14 text-green-600" />
              </div>
            </div>

            <h3 id="full-success-title" className="mt-6 text-2xl sm:text-3xl font-black text-gray-800">
              Pengajuan Terkirim
            </h3>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">Data kamu sudah kami terima. Tim kami akan menghubungi lewat telepon atau WhatsApp dalam 1x24 jam kerja untuk melanjutkan proses pengajuan.</p>

            {refNumber && (
              <div className="mt-5 inline-block rounded-2xl bg-red-50 border border-red-100 px-5 py-3">
                <p className="text-xs text-gray-500 font-semibold">Nomor referensi</p>
                <p className="text-lg font-black text-red-600 tracking-wide">{refNumber}</p>
              </div>
            )}

            <button onClick={handleFinish} className="mt-7 w-full py-3 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">
              Selesai
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MultiFinanceFullFormTwo;
