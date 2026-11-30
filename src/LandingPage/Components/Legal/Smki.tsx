import { ShieldCheck, Lock, FileCheck2, Server } from "lucide-react";

type Section = {
  no: number;
  title: string;
  paragraphs?: string[];
  listLabel?: string;
  list?: string[];
  ordered?: boolean;
  after?: string[];
};

const principles = [
  {
    title: "Kerahasiaan (Confidentiality)",
    description: "Informasi hanya dapat diakses oleh pihak yang memiliki kewenangan dan kebutuhan yang sah sesuai dengan tugas dan tanggung jawabnya.",
    icon: Lock,
  },
  {
    title: "Integritas (Integrity)",
    description: "Informasi harus dijaga agar tetap akurat, lengkap, konsisten, dan terlindungi dari perubahan yang tidak sah.",
    icon: FileCheck2,
  },
  {
    title: "Ketersediaan (Availability)",
    description: "Sistem dan informasi harus dapat diakses oleh pihak yang berwenang sesuai kebutuhan operasional dan tingkat layanan yang ditetapkan.",
    icon: Server,
  },
];

const sections: Section[] = [
  {
    no: 2,
    title: "Tujuan Kebijakan",
    paragraphs: ["Kebijakan Sistem Manajemen Keamanan Informasi ini ditetapkan untuk:"],
    ordered: true,
    list: [
      "Menjamin kerahasiaan, integritas, dan ketersediaan informasi yang dikelola oleh Pindar.id.",
      "Melindungi data pengguna, mitra bisnis, serta informasi internal perusahaan.",
      "Mengurangi risiko keamanan informasi yang dapat mengganggu operasional dan layanan Pindar.id.",
      "Mencegah akses, penggunaan, pengungkapan, atau perubahan informasi tanpa otorisasi.",
      "Meningkatkan kesadaran dan tanggung jawab seluruh personel terhadap keamanan informasi.",
      "Mendukung kepatuhan terhadap peraturan perundang-undangan dan ketentuan yang berlaku.",
      "Mendukung penerapan dan peningkatan berkelanjutan Sistem Manajemen Keamanan Informasi sesuai standar ISO/IEC 27001.",
      "Menjaga kepercayaan pengguna dan mitra bisnis terhadap layanan Pindar.id.",
    ],
  },
  {
    no: 3,
    title: "Ruang Lingkup",
    paragraphs: ["Kebijakan ini berlaku terhadap seluruh kegiatan pengelolaan keamanan informasi yang berkaitan dengan operasional Pindar.id, termasuk:"],
    list: [
      "Website dan platform digital Pindar.id.",
      "Infrastruktur teknologi informasi dan komunikasi.",
      "Sistem aplikasi, database, server, serta layanan cloud yang digunakan.",
      "Informasi dan data pengguna.",
      "Informasi mitra penyedia layanan keuangan.",
      "Informasi bisnis, administrasi, dan operasional perusahaan.",
      "Pengelolaan akun, hak akses, dan identitas pengguna sistem.",
      "Pengembangan, pemeliharaan, serta pembaruan sistem.",
      "Pengelolaan informasi oleh karyawan, tenaga kerja, konsultan, vendor, dan pihak ketiga yang memiliki akses terhadap sistem Pindar.id.",
    ],
  },
  // Section 4 (Prinsip) dirender khusus di bawah
  {
    no: 5,
    title: "Komitmen Manajemen",
    paragraphs: ["Manajemen Pindar.id berkomitmen untuk:"],
    ordered: true,
    list: [
      "Menetapkan keamanan informasi sebagai bagian dari strategi dan tata kelola perusahaan.",
      "Menyediakan sumber daya yang diperlukan untuk mendukung penerapan SMKI.",
      "Melakukan identifikasi, penilaian, dan pengelolaan risiko keamanan informasi secara berkala.",
      "Memastikan penerapan kontrol keamanan yang sesuai dengan tingkat risiko.",
      "Mendorong budaya keamanan informasi di seluruh lingkungan kerja.",
      "Melakukan evaluasi terhadap efektivitas kebijakan dan prosedur keamanan informasi.",
      "Melakukan perbaikan berkelanjutan terhadap Sistem Manajemen Keamanan Informasi.",
      "Memastikan kepatuhan terhadap ketentuan PSE dan peraturan terkait keamanan sistem elektronik.",
      "Mendukung penerapan standar ISO/IEC 27001 dalam pengelolaan keamanan informasi perusahaan.",
    ],
  },
  {
    no: 6,
    title: "Pengelolaan dan Perlindungan Data",
    paragraphs: ["Pindar.id berkomitmen untuk mengelola informasi dan data secara bertanggung jawab melalui penerapan langkah-langkah pengamanan yang sesuai, antara lain:"],
    list: [
      "Pengumpulan dan pemrosesan data sesuai tujuan layanan.",
      "Pembatasan akses terhadap informasi berdasarkan kewenangan.",
      "Perlindungan data dari akses dan pengungkapan yang tidak sah.",
      "Pengamanan penyimpanan dan transmisi data sesuai kebutuhan risiko.",
      "Pengelolaan data sesuai ketentuan retensi dan penghapusan yang berlaku.",
      "Perlindungan informasi pengguna dalam setiap proses operasional platform.",
    ],
    after: ["Pindar.id tidak akan menggunakan atau mengungkapkan informasi pengguna di luar tujuan yang sah, kecuali berdasarkan persetujuan, kewajiban hukum, atau ketentuan lain yang diperbolehkan oleh peraturan perundang-undangan."],
  },
  {
    no: 7,
    title: "Pengendalian Akses",
    paragraphs: ["Pindar.id menerapkan pengendalian akses terhadap sistem dan informasi berdasarkan prinsip kebutuhan kerja (need-to-know) dan kewenangan minimum (least privilege)."],
    listLabel: "Setiap akses terhadap sistem informasi harus:",
    ordered: true,
    list: ["Memiliki otorisasi yang sesuai.", "Diberikan berdasarkan kebutuhan pekerjaan.", "Dikelola dan ditinjau secara berkala.", "Dicabut apabila tidak lagi diperlukan.", "Dilindungi dengan mekanisme autentikasi yang sesuai."],
  },
  {
    no: 8,
    title: "Pengelolaan Risiko Keamanan Informasi",
    paragraphs: ["Pindar.id melakukan pengelolaan risiko keamanan informasi secara terencana untuk mengidentifikasi potensi ancaman, kerentanan, dan dampak yang dapat memengaruhi sistem maupun data."],
    listLabel: "Pengelolaan risiko dilakukan melalui:",
    list: ["Identifikasi aset informasi.", "Penilaian ancaman dan kerentanan.", "Analisis dampak terhadap operasional.", "Penetapan langkah mitigasi dan kontrol keamanan.", "Pemantauan serta evaluasi risiko secara berkala."],
  },
  {
    no: 9,
    title: "Penanganan Insiden Keamanan Informasi",
    paragraphs: ["Pindar.id menetapkan mekanisme penanganan insiden keamanan informasi yang mencakup:"],
    ordered: true,
    list: [
      "Identifikasi dan pelaporan insiden.",
      "Penilaian tingkat risiko dan dampak insiden.",
      "Tindakan penanganan dan pembatasan dampak.",
      "Pemulihan sistem dan layanan.",
      "Dokumentasi serta evaluasi insiden.",
      "Penerapan tindakan korektif dan pencegahan.",
    ],
    after: ["Setiap personel dan pihak terkait wajib melaporkan dugaan insiden keamanan informasi kepada pihak yang berwenang di lingkungan Pindar.id."],
  },
  {
    no: 10,
    title: "Keberlangsungan Layanan",
    paragraphs: [
      "Pindar.id berkomitmen untuk menjaga keberlangsungan operasional sistem dan layanan melalui penerapan langkah-langkah yang sesuai, termasuk pengelolaan cadangan data, pemulihan sistem, serta perencanaan penanganan gangguan.",
      "Langkah-langkah tersebut bertujuan untuk mengurangi dampak gangguan terhadap layanan dan memastikan pemulihan operasional secara terencana.",
    ],
  },
  {
    no: 11,
    title: "Kepatuhan dan Tanggung Jawab",
    paragraphs: [
      "Seluruh karyawan, pengelola sistem, mitra kerja, konsultan, vendor, serta pihak ketiga yang memiliki akses terhadap informasi Pindar.id wajib mematuhi kebijakan dan prosedur keamanan informasi yang berlaku.",
      "Pindar.id berkomitmen untuk memperhatikan ketentuan terkait:",
    ],
    list: ["Penyelenggaraan Sistem Elektronik.", "Perlindungan Data Pribadi.", "Keamanan sistem elektronik.", "Standar ISO/IEC 27001.", "Peraturan perundang-undangan lain yang relevan dengan kegiatan operasional perusahaan."],
    after: ["Setiap pelanggaran terhadap kebijakan ini akan ditindaklanjuti sesuai dengan ketentuan internal perusahaan, perjanjian kerja sama, dan peraturan perundang-undangan yang berlaku."],
  },
  {
    no: 12,
    title: "Evaluasi dan Peningkatan Berkelanjutan",
    paragraphs: ["Kebijakan Sistem Manajemen Keamanan Informasi ini akan ditinjau secara berkala dan diperbarui apabila terdapat perubahan terhadap:"],
    list: ["Risiko keamanan informasi.", "Teknologi dan infrastruktur sistem.", "Proses bisnis dan layanan.", "Peraturan perundang-undangan.", "Standar keamanan informasi yang diterapkan."],
    after: ["Pindar.id berkomitmen untuk melakukan peningkatan berkelanjutan terhadap efektivitas Sistem Manajemen Keamanan Informasi guna menjaga kepercayaan pengguna dan mitra bisnis."],
  },
  {
    no: 13,
    title: "Pernyataan Kebijakan",
    paragraphs: [
      "Pindar.id menyadari bahwa keamanan informasi merupakan fondasi penting dalam membangun layanan agregasi fintech yang terpercaya, transparan, dan bertanggung jawab.",
      "Dengan telah terdaftarnya Pindar.id sebagai Penyelenggara Sistem Elektronik (PSE) pada Kominfo serta penerapan Sistem Manajemen Keamanan Informasi berdasarkan standar ISO/IEC 27001, Pindar.id menegaskan komitmennya untuk senantiasa menjaga keamanan informasi, melindungi data pengguna, serta meningkatkan kualitas tata kelola teknologi informasi.",
      "Kebijakan ini menjadi pedoman bagi seluruh pihak yang terlibat dalam pengelolaan dan penggunaan sistem informasi Pindar.id.",
    ],
  },
];

const SectionCard = ({ section }: { section: Section }) => (
  <div className="bg-white border border-gray-100 rounded-[2rem] shadow-lg p-6 lg:p-8">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
        <span className="text-red-500 font-black text-lg">{section.no}</span>
      </div>

      <h3 className="text-lg md:text-2xl font-black text-gray-800">{section.title}</h3>
    </div>

    <div className="mt-5 space-y-3 text-gray-700 leading-relaxed text-sm md:text-base">
      {section.paragraphs?.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      {section.listLabel && <p>{section.listLabel}</p>}

      {section.list &&
        (section.ordered ? (
          <ol className="list-decimal pl-5 space-y-2 marker:text-red-500 marker:font-bold">
            {section.list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        ) : (
          <ul className="list-disc pl-5 space-y-2 marker:text-red-500">
            {section.list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ))}

      {section.after?.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  </div>
);

const KebijakanSMKI = () => {
  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-red-500" />
        </div>

        <div>
          <h2 className="text-xl md:text-3xl font-black text-gray-800">Kebijakan SMKI</h2>

          <p className="mt-2 text-gray-500 text-xs md:text-base">Sistem Manajemen Keamanan Informasi (Information Security Management System Policy) Pindar.id</p>
        </div>
      </div>

      {/* 1. PENDAHULUAN */}
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-100 rounded-[2rem] p-6 lg:p-8 mb-8">
        <h3 className="text-lg md:text-2xl font-black text-gray-800 mb-4">1. Pendahuluan</h3>

        <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base">
          <p>
            Pindar.id merupakan platform agregasi fintech yang menyediakan informasi dan layanan penghubung bagi masyarakat dalam memperoleh berbagai produk keuangan digital, meliputi Pinjaman Daring (Pindar), Kartu Kredit, Kredit Tanpa
            Agunan (KTA), Paylater, Kredit Pemilikan Rumah (KPR), serta layanan Multifinance atau Leaseback BPKB.
          </p>
          <p>Dalam menjalankan kegiatan operasionalnya, Pindar.id berkomitmen untuk menjaga kerahasiaan, integritas, dan ketersediaan informasi serta data yang dikelola melalui sistem dan layanan platform.</p>
          <p>Keamanan informasi merupakan bagian penting dari tata kelola perusahaan dan menjadi tanggung jawab seluruh pihak yang terlibat dalam pengelolaan, pengembangan, serta penggunaan sistem informasi Pindar.id.</p>
          <p>
            Oleh karena itu, Pindar.id menetapkan Kebijakan Sistem Manajemen Keamanan Informasi (SMKI) sebagai pedoman dalam melindungi informasi dari risiko kehilangan, penyalahgunaan, perubahan tanpa izin, pengungkapan yang tidak sah,
            maupun gangguan terhadap sistem dan layanan.
          </p>
          <p>Pindar.id telah memiliki Tanda Daftar Penyelenggara Sistem Elektronik (PSE) pada Kementerian Komunikasi dan Informatika Republik Indonesia (Kominfo) sesuai dengan ketentuan yang berlaku.</p>
          <p>
            Sebagai bagian dari komitmen terhadap keamanan informasi, Pindar.id juga menerapkan Sistem Manajemen Keamanan Informasi berdasarkan standar ISO/IEC 27001, yang menjadi landasan dalam pengelolaan risiko keamanan informasi secara
            terstruktur, sistematis, dan berkelanjutan.
          </p>
          <p className="font-semibold">Penerapan kebijakan ini bertujuan untuk membangun ekosistem agregasi fintech yang aman, terpercaya, transparan, dan bertanggung jawab bagi seluruh pengguna serta mitra bisnis.</p>
        </div>
      </div>

      {/* SECTIONS */}
      <div className="space-y-6">
        {/* 2 & 3 */}
        {sections
          .filter((s) => s.no <= 3)
          .map((s) => (
            <SectionCard key={s.no} section={s} />
          ))}

        {/* 4. PRINSIP */}
        <div className="bg-white border border-gray-100 rounded-[2rem] shadow-lg p-6 lg:p-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
              <span className="text-red-500 font-black text-lg">4</span>
            </div>

            <h3 className="text-lg md:text-2xl font-black text-gray-800">Prinsip Keamanan Informasi</h3>
          </div>

          <p className="mt-5 text-gray-700 leading-relaxed text-sm md:text-base">Pindar.id menerapkan prinsip keamanan informasi berdasarkan tiga aspek utama:</p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            {principles.map((p) => {
              const Icon = p.icon;

              return (
                <div key={p.title} className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>

                  <h4 className="mt-4 font-bold text-gray-800 text-sm md:text-base">{p.title}</h4>

                  <p className="mt-2 text-gray-700 leading-relaxed text-sm">{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 - 13 */}
        {sections
          .filter((s) => s.no >= 5)
          .map((s) => (
            <SectionCard key={s.no} section={s} />
          ))}
      </div>

      {/* DITETAPKAN OLEH */}
      <div className="mt-8 bg-gradient-to-r from-red-600 to-red-500 rounded-[2rem] p-6 lg:p-8 shadow-xl">
        <p className="text-white/80 text-xs md:text-sm font-semibold uppercase tracking-wider">Ditetapkan oleh</p>

        <p className="mt-3 text-white font-black text-lg md:text-2xl">Yudi Cahya Prawira</p>

        <p className="mt-1 text-white/90 text-sm md:text-base">Chief Technology Officer (CTO)</p>
        <p className="text-white/90 text-sm md:text-base">Pindar.id</p>
      </div>
    </div>
  );
};

export default KebijakanSMKI;
