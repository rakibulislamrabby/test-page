import type { SolutionsOverlay } from "../types";

export const solutions: SolutionsOverlay = {
  pages: {
    "agentic-waf": {
      category: "Runtime & kode",
      tagline: "Hentikan serangan sebelum mencapai aplikasi Anda.",
      title: "Hentikan serangan",
      titleAccent: "sebelum mencapai aplikasi Anda.",
      sub: "Agentic WAF memantau traffic langsung, menyelidiki permintaan mencurigakan, dan menulis aturan baru bersama Anda, sehingga tim Anda memblokir serangan nyata tanpa tenggelam dalam peringatan.",
      pills: ["Pemantauan traffic langsung", "Virtual Patching", "Generator aturan AI"],
      without: [
        "Aturan statis melewatkan pola serangan baru",
        "Setiap permintaan yang diblokir jatuh ke analis",
        "Zero-day menunggu rilis kode berikutnya",
      ],
      with: [
        "Agen melakukan triase traffic langsung sesuai konteks",
        "Investigasi tiba lengkap dengan intelijen ancaman",
        "Virtual patch langsung melindungi CVE yang diketahui",
      ],
      challenges: [
        {
          title: "Serangan berubah lebih cepat dari aturan",
          text: "WAF berbasis signature memblokir payload lama dan meloloskan varian baru begitu saja.",
        },
        {
          title: "Kelelahan peringatan mengubur ancaman nyata",
          text: "Ribuan permintaan diblokir setiap hari, tanpa gambaran jelas mana yang benar-benar penting.",
        },
        {
          title: "Patch tertinggal dari pengungkapan",
          text: "CVE kritis sudah publik jauh sebelum perbaikan kode mencapai produksi.",
        },
      ],
      steps: [
        {
          title: "Pantau",
          text: "Setiap permintaan diperiksa dan dicatat beserta jenis serangan, asal, dan targetnya.",
          tag: "Traffic langsung",
        },
        {
          title: "Selidiki",
          text: "Aktivitas mencurigakan menjadi kasus, diperkaya dengan reputasi IP dan intelijen host.",
          tag: "Intelijen ancaman",
        },
        {
          title: "Tanggapi",
          text: "Blokir, batasi laju, atau terapkan virtual patch. Jelaskan aturan baru dengan bahasa sehari-hari dan tinjau terlebih dahulu.",
          tag: "Generator aturan",
        },
        {
          title: "Bagikan",
          text: "Serangan yang diblokir dan upaya bypass mengalir ke SAST, DAST, dan Resolve sebagai konteks bersama.",
          tag: "Konteks bersama",
        },
      ],
      flow: {
        nodes: [
          null,
          null,
          { label: "Aplikasi" },
          { label: "Diblokir" },
          { label: "Konteks bersama" },
        ],
      },
      capabilities: [
        {
          title: "Perlindungan OWASP Top 10",
          text: "Blokir pola serangan umum dan kustom di edge.",
        },
        {
          title: "DoS & pembatasan laju",
          text: "Lindungi aplikasi dari banjir traffic dan penyalahgunaan.",
        },
        {
          title: "Manajemen bot & crawler",
          text: "Pisahkan bot yang baik dari otomatisasi berbahaya.",
        },
        {
          title: "Virtual Patching",
          text: "Mitigasi zero-day tanpa menunggu rilis.",
        },
        {
          title: "Investigasi intelijen ancaman",
          text: "Kasus diperkaya dengan reputasi IP dan data host.",
        },
        {
          title: "Generator aturan AI",
          text: "Bicaralah dengan WAF dan terapkan aturan langsung dari percakapan.",
        },
      ],
      roles: [
        {
          title: "SOC & respons insiden",
          text: "Kasus yang diperkaya, log langsung, dan peringatan Jira atau Slack untuk setiap insiden.",
        },
        {
          title: "Tim AppSec",
          text: "Lihat kelemahan tingkat kode mana yang benar-benar sedang diincar penyerang.",
        },
        {
          title: "Tim platform",
          text: "Jalankan WAF dan SSL multi-domain dari satu konsol.",
        },
      ],
      product: { label: "Jelajahi Agentic WAF" },
    },

    "agentic-code-analysis": {
      category: "Runtime & kode",
      tagline: "Temukan kerentanan dalam kode, sebelum penyerang menemukannya.",
      title: "Temukan kerentanan dalam kode",
      titleAccent: "sebelum dirilis.",
      sub: "Agentic Code Analysis meninjau kode sumber, dependensi, infrastruktur, paket Android, dan image kontainer sebelum kode mencapai produksi.",
      pills: ["SAST", "SCA", "IaC", "APK", "Pemindaian image kontainer"],
      without: [
        "Tinjauan keamanan terjadi setelah rilis",
        "Token yang bocor tetap valid sampai ada yang menyadarinya",
        "Temuan datang tanpa perbaikan",
      ],
      with: [
        "Setiap perubahan ditinjau sesuai konteks",
        "Secret yang terekspos ditandai dan dicabut",
        "Pull request perbaikan siap di-merge",
      ],
      challenges: [
        {
          title: "Tinjauan tidak mampu mengimbangi commit",
          text: "Tim keamanan tidak dapat meninjau setiap perubahan di setiap repositori secara manual.",
        },
        {
          title: "Secret menyelinap ke repositori",
          text: "API key dan token ter-commit, disalin antarproyek, lalu terlupakan.",
        },
        {
          title: "Dependensi membawa risiko tersembunyi",
          text: "Paket open-source membawa CVE yang diketahui ke rantai pasok perangkat lunak Anda.",
        },
      ],
      steps: [
        {
          title: "Pindai",
          text: "Kode dipindai dari ekstensi IDE dan pipeline CI pada setiap perubahan.",
        },
        {
          title: "Analisis",
          text: "Agen meninjau temuan SAST, SCA, IaC, APK, dan image kontainer dalam satu kali proses.",
          tag: "Lima jenis pemindaian",
        },
        {
          title: "Perbaiki",
          text: "Saran perbaikan ditulis dan dibuka sebagai pull request untuk ditinjau.",
          tag: "Buat PR",
        },
        {
          title: "Verifikasi",
          text: "Perbaikan yang di-merge dipindai ulang, dan sisa risiko mengalir ke Resolve.",
          tag: "Konteks bersama",
        },
      ],
      flow: {
        nodes: [
          { label: "Kode" },
          { label: "Pindai" },
          { label: "Tinjau perbaikan" },
          null,
          { label: "Jalur terjangkau" },
          null,
        ],
      },
      capabilities: [
        {
          title: "SAST",
          text: "Tinjau temuan pada kode sumber sebelum merge.",
        },
        {
          title: "SCA",
          text: "Periksa paket dan dependensi yang rentan.",
        },
        {
          title: "IaC",
          text: "Pindai infrastruktur sebagai kode untuk miskonfigurasi.",
        },
        {
          title: "APK",
          text: "Pindai paket aplikasi Android.",
        },
        {
          title: "Pemindaian image kontainer",
          text: "Pindai image kontainer untuk risiko yang diketahui.",
        },
        {
          title: "Pemetaan kepatuhan",
          text: "Selaraskan temuan dengan framework regulasi dan industri.",
        },
      ],
      roles: [
        {
          title: "DevSecOps & engineering",
          text: "Temuan langsung di IDE dan CI, lengkap dengan perbaikannya.",
        },
        {
          title: "Tim AppSec",
          text: "Satu tampilan risiko kode di setiap repositori.",
        },
        {
          title: "CISO & GRC",
          text: "Temuan kode dipetakan ke framework yang Anda laporkan.",
        },
      ],
      product: { label: "Jelajahi Agentic Code Analysis" },
    },

    "agentic-dast": {
      category: "Runtime & kode",
      tagline: "Uji aplikasi dan sistem layaknya penyerang, secara aman dan berkelanjutan.",
      title: "Uji layaknya penyerang,",
      titleAccent: "secara aman dan berkelanjutan.",
      sub: "Agentic DAST memindai aplikasi dan host yang berjalan sesuai jadwal Anda, melakukan triase masalah berdasarkan CVSS beserta bukti, dan memandu tim Anda di setiap perbaikan.",
      pills: ["Triase masalah berdasarkan CVSS", "Laporan kerentanan", "Asisten AI"],
      without: [
        "Pentest hanya dilakukan setahun sekali",
        "Laporan datang sebagai PDF statis",
        "Temuan tanpa bukti dapat dieksploitasi",
      ],
      with: [
        "Pemindaian berjalan terus terhadap target live",
        "Masalah diperingkat berdasarkan CVSS beserta bukti",
        "Asisten AI memandu setiap perbaikan",
      ],
      challenges: [
        {
          title: "Pengujian sesekali cepat usang",
          text: "Pentest tahunan menyisakan titik buta berbulan-bulan di antara satu laporan dan berikutnya.",
        },
        {
          title: "Pemindai membanjiri tim dengan noise",
          text: "Hasil yang belum terverifikasi mengubur masalah yang benar-benar dapat dieksploitasi.",
        },
        {
          title: "Host tertinggal dari patch",
          text: "Kerentanan OS dan layanan menumpuk di antara jendela pemeliharaan.",
        },
      ],
      steps: [
        {
          title: "Targetkan",
          text: "Atur host dan kredensial di setiap lingkungan yang Anda uji.",
          tag: "Host",
        },
        {
          title: "Pindai",
          text: "Pemindaian langsung berjalan terhadap aplikasi aktif dengan output streaming.",
          tag: "Terminal langsung",
        },
        {
          title: "Triase",
          text: "Masalah diperingkat berdasarkan CVSS dan dilengkapi bukti request dan response.",
          tag: "Triase CVSS",
        },
        {
          title: "Remediasi",
          text: "Asisten AI menyarankan perbaikan, dan pengujian ulang memastikannya tertutup.",
          tag: "Asisten AXION",
        },
      ],
      flow: {
        nodes: [
          { label: "Aplikasi + OS" },
          { label: "Pindai DAST" },
          { label: "Bukti eksploit" },
          { label: "AXION (opsional)" },
          { label: "Perbaiki & uji ulang" },
        ],
      },
      capabilities: [
        {
          title: "Pengujian aplikasi dinamis",
          text: "Pemindaian langsung terhadap aplikasi yang berjalan.",
        },
        {
          title: "Manajemen host & kredensial",
          text: "Atur target pemindaian di berbagai lingkungan.",
        },
        {
          title: "Alur kerja penetrasi langsung",
          text: "Terminal pemindaian streaming untuk pengujian real-time.",
        },
        {
          title: "Asisten penetrasi AI",
          text: "Remediasi terpandu dari temuan DAST.",
        },
        {
          title: "Pelaporan kerentanan",
          text: "Masalah terprioritaskan dengan tingkat keparahan dan bukti.",
        },
        {
          title: "Manajemen patch OS",
          text: "Panduan patch untuk kerentanan tingkat host.",
        },
      ],
      roles: [
        {
          title: "Tim pengujian keamanan",
          text: "Cakupan berkelanjutan di antara pengujian manual.",
        },
        {
          title: "Tim AppSec",
          text: "Masalah yang dapat dieksploitasi beserta bukti, diperingkat menurut keparahan.",
        },
        {
          title: "IT & infrastruktur",
          text: "Kerentanan host dan OS dengan panduan patch.",
        },
      ],
      product: { label: "Jelajahi Agentic DAST" },
    },

    "api-security": {
      category: "Eksposur",
      tagline: "Temukan setiap API. Klasifikasikan risiko. Alirkan eksposur ke hilir.",
      title: "Temukan setiap API,",
      titleAccent: "lalu uji berdasarkan risiko.",
      sub: "API Security menemukan endpoint yang Anda ketahui maupun yang tidak, mengklasifikasikan risikonya, dan mengujinya secara bertingkat sehingga eksposur langsung masuk ke antrean berperingkat Anda.",
      pills: ["Penemuan API", "Pemindaian API bertingkat", "Shadow & zombie API"],
      without: [
        "Endpoint tak terdokumentasi tanpa pemilik",
        "Setiap API diuji dengan cara yang sama, atau tidak sama sekali",
        "Risiko API dilacak di spreadsheet",
      ],
      with: [
        "Shadow dan zombie API ditemukan",
        "Kedalaman pengujian sesuai tingkat risiko",
        "Masalah API di antrean berperingkat yang sama",
      ],
      challenges: [
        {
          title: "Anda tidak bisa melindungi yang tidak terlihat",
          text: "Endpoint tersembunyi dan terlupakan tetap aktif lama setelah tidak ada yang mengingatnya.",
        },
        {
          title: "Data sensitif tersembunyi di depan mata",
          text: "Endpoint mengekspos data pribadi dan autentikasi lemah tanpa ada yang menyadarinya.",
        },
        {
          title: "Pengujian tidak mengimbangi rilis",
          text: "Pengujian API manual tidak mampu mengikuti deployment mingguan.",
        },
      ],
      steps: [
        {
          title: "Temukan",
          text: "Endpoint ditemukan dari traffic langsung dan spesifikasi, termasuk shadow API.",
          tag: "Penemuan API",
        },
        {
          title: "Klasifikasikan",
          text: "Setiap API dinilai berdasarkan data sensitif, celah autentikasi, dan eksposur.",
          tag: "Tingkat risiko",
        },
        {
          title: "Uji",
          text: "Pengujian otomatis berjalan dengan kedalaman sesuai setiap tingkat risiko.",
          tag: "Pemindaian bertingkat",
        },
        {
          title: "Lacak",
          text: "Masalah API dikelola hingga tuntas dan dibagikan ke WAF dan Resolve.",
          tag: "Konteks bersama",
        },
      ],
      flow: {
        lanes: ["Penemuan API", "Pengujian API"],
        nodes: [
          { label: "Traffic langsung" },
          { label: "Penemuan" },
          null,
          { label: "Inventaris API" },
          { label: "Uji bertingkat" },
          { label: "Temuan" },
        ],
      },
      capabilities: [
        {
          title: "Penemuan API",
          text: "Temukan endpoint yang tidak terdokumentasi dan terlupakan.",
        },
        {
          title: "Shadow & zombie API",
          text: "Munculkan endpoint yang seharusnya tidak lagi aktif.",
        },
        {
          title: "Klasifikasi risiko API",
          text: "Penilaian data sensitif, celah autentikasi, dan eksposur.",
        },
        {
          title: "Pengujian keamanan bertingkat",
          text: "Pengujian otomatis terhadap katalog API Anda.",
        },
        {
          title: "Manajemen masalah API",
          text: "Lacak dan remediasi kerentanan khusus API.",
        },
        {
          title: "Konteks eksposur bersama",
          text: "Risiko API mengalir ke aturan WAF dan peringkat Resolve.",
        },
      ],
      roles: [
        {
          title: "Tim AppSec",
          text: "Tampilan berperingkat risiko dari setiap API yang Anda ekspos.",
        },
        {
          title: "DevSecOps & engineering",
          text: "Pengujian API yang mengikuti setiap rilis.",
        },
        {
          title: "Tim platform",
          text: "Katalog endpoint langsung beserta pemiliknya.",
        },
      ],
      product: { label: "Jelajahi API Security" },
    },

    "agentic-cloud-security": {
      category: "Eksposur",
      tagline: "Amankan postur cloud sebelum miskonfigurasi menjadi pelanggaran.",
      title: "Tutup miskonfigurasi cloud",
      titleAccent: "sebelum menjadi pelanggaran.",
      sub: "Agentic Cloud Security melacak postur di seluruh akun Anda, meninjau IAM untuk akses berisiko, dan menemukan eksposur publik, diberi bobot sesuai nilai setiap aset.",
      pills: ["Dasbor postur", "Tinjauan IAM", "Eksposur publik"],
      without: [
        "Drift tidak terdeteksi di antara audit",
        "Identitas dengan hak berlebih terus menumpuk",
        "Setiap miskonfigurasi tampak sama mendesaknya",
      ],
      with: [
        "Postur dilacak di seluruh akun",
        "IAM ditinjau untuk akses berisiko",
        "Eksposur diperingkat menurut bobot aset",
      ],
      challenges: [
        {
          title: "Cloud berubah setiap hari",
          text: "Sumber daya baru dan perubahan kebijakan menciptakan eksposur lebih cepat daripada yang dapat ditangkap tinjauan manual.",
        },
        {
          title: "Identitas adalah perimeter baru",
          text: "Peran dengan hak berlebih mengubah kesalahan kecil menjadi insiden serius.",
        },
        {
          title: "Temuan tanpa konteks bisnis",
          text: "Bucket publik berisi aset pemasaran tidak sama dengan bucket yang menyimpan data pelanggan.",
        },
      ],
      steps: [
        {
          title: "Hubungkan",
          text: "Satukan akun cloud Anda dalam satu dasbor postur.",
          tag: "Postur",
        },
        {
          title: "Nilai",
          text: "Agen memeriksa layanan untuk miskonfigurasi dan drift.",
          tag: "Miskonfigurasi",
        },
        {
          title: "Tinjau",
          text: "IAM ditinjau untuk akses berisiko dan eksposur publik ditandai.",
          tag: "Tinjauan IAM",
        },
        {
          title: "Timbang",
          text: "Bobot aset dikirim ke Resolve sehingga risiko cloud diperingkat bersama kode dan runtime.",
          tag: "Bobot Resolve",
        },
      ],
      flow: {
        nodes: [
          null,
          { label: "Pindai CSPM" },
          { label: "Temuan" },
          { label: "Bobot eksposur" },
          null,
        ],
      },
      capabilities: [
        {
          title: "Dasbor postur",
          text: "Postur cloud di seluruh akun dalam satu tampilan.",
        },
        {
          title: "Tinjauan IAM",
          text: "Temukan identitas dengan hak berlebih dan akses berisiko.",
        },
        {
          title: "Eksposur publik",
          text: "Sumber daya yang dapat dijangkau dari internet, ditandai.",
        },
        {
          title: "Bobot Resolve",
          text: "Nilai aset mengalir ke antrean remediasi berperingkat.",
        },
      ],
      roles: [
        {
          title: "Tim platform & cloud",
          text: "Postur, IAM, dan eksposur di satu tempat.",
        },
        {
          title: "Tim AppSec",
          text: "Konteks cloud berdampingan dengan temuan kode dan runtime.",
        },
        {
          title: "CISO & GRC",
          text: "Gambaran jelas risiko cloud untuk setiap tinjauan.",
        },
      ],
      product: { label: "Jelajahi Cloud Security" },
    },

    "axiler-resolve": {
      category: "Triase",
      tagline: "Satu antrean berperingkat untuk Athena dan pemindai yang sudah Anda miliki.",
      title: "Satu antrean berperingkat",
      titleAccent: "untuk setiap pemindai.",
      sub: "Axiler Resolve menyerap temuan dari Athena dan alat yang sudah Anda miliki, menggabungkan duplikat, memverifikasi bobot aset bersama tim Anda, dan memeringkat apa yang harus diperbaiki terlebih dahulu.",
      pills: ["Ingesti pihak ketiga", "Korelasi lintas alat", "Persetujuan manusia"],
      without: [
        "Temuan tersebar di berbagai alat terpisah",
        "Masalah yang sama dilaporkan berulang kali",
        "Prioritas hanya ditentukan oleh tingkat keparahan",
      ],
      with: [
        "Temuan Athena dan pihak ketiga di satu tempat",
        "Duplikat digabung menjadi satu temuan",
        "Diperingkat berdasarkan eksploitabilitas dan bobot aset",
      ],
      challenges: [
        {
          title: "Terlalu banyak alat, tanpa satu tampilan",
          text: "Setiap pemindai punya konsol, format, dan backlog sendiri.",
        },
        {
          title: "Keparahan bukan prioritas",
          text: "CVE kritis pada layanan yang tidak dipakai kurang penting dibanding CVE sedang pada API pembayaran Anda.",
        },
        {
          title: "Otomatisasi tanpa persetujuan",
          text: "Tim tidak akan memercayai perbaikan yang mencapai produksi tanpa tinjauan manusia.",
        },
      ],
      steps: [
        {
          title: "Serap",
          text: "Agen Athena dan pemindai pihak ketiga mengirim temuan ke Resolve.",
          tag: "Snyk · Semgrep · lainnya",
        },
        {
          title: "Korelasikan",
          text: "Temuan yang cocok dari berbagai alat digabung menjadi satu catatan.",
          tag: "Korelasi",
        },
        {
          title: "Timbang & peringkat",
          text: "Resolve menyarankan bobot aset, tim Anda mengonfirmasinya, dan antrean diperingkat.",
          tag: "Bobot aset",
        },
        {
          title: "Setujui",
          text: "Perbaikan dirutekan dengan konteks lengkap dan dirilis hanya setelah persetujuan manusia.",
          tag: "Melibatkan manusia",
        },
      ],
      flow: {
        nodes: [
          { label: "Pemindai" },
          null,
          { label: "Antrean berperingkat" },
          { label: "Bobot aset" },
          { label: "Persetujuan manusia" },
        ],
      },
      capabilities: [
        {
          title: "Ingesti pihak ketiga",
          text: "Hubungkan Snyk, Semgrep, dan alat yang sudah Anda miliki.",
        },
        {
          title: "Korelasi lintas alat",
          text: "Gabungkan output agen dan temuan eksternal dalam satu tampilan.",
        },
        {
          title: "Verifikasi bobot aset",
          text: "Resolve menyarankan bobot, tim Anda mengonfirmasinya.",
        },
        {
          title: "Prioritisasi berbasis konteks",
          text: "Peringkat berdasarkan eksploitabilitas, keterjangkauan, dan dampak.",
        },
        {
          title: "Persetujuan human-in-the-loop",
          text: "Perbaikan dirilis hanya setelah tim Anda menyetujuinya.",
        },
        {
          title: "Antrean remediasi berperingkat",
          text: "Satu antrean yang menjadi acuan kerja seluruh tim Anda.",
        },
      ],
      roles: [
        {
          title: "Tim AppSec",
          text: "Satu antrean, bukan satu konsol per pemindai.",
        },
        {
          title: "CISO & GRC",
          text: "Risiko diperingkat berdasarkan apa yang penting bagi bisnis.",
        },
        {
          title: "Pimpinan engineering",
          text: "Perbaikan datang dengan konteks dan pemilik yang jelas.",
        },
      ],
      product: { label: "Jelajahi Axiler Resolve" },
    },
  },
};
