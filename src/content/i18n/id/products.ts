import type { ProductsOverlay } from "../types";

export const products: ProductsOverlay = {
  products: {
    "agentic-waf": {
      tagline: "Hentikan serangan sebelum mencapai aplikasi Anda.",
      description:
        "Agentic WAF adalah Web Application Firewall cerdas Anda, dibangun untuk aplikasi modern, API, dan lingkungan multi-domain. Pantau trafik, blokir ancaman secara real time, bagikan konteks probe ke agen lain, dan selidiki insiden tanpa meninggalkan platform.",
      capabilities: [
        "Dasbor WAF dengan visibilitas per domain",
        "Log dan laporan trafik real time",
        "Investigasi insiden dengan threat intelligence (VirusTotal, Shodan, AbuseIPDB, AlienVault, HoneyDB)",
        "AI rule generator: berbicara dengan WAF dalam bahasa sehari-hari dan deploy aturan kustom langsung dari percakapan",
        "Virtual patching untuk respons zero-day yang cepat",
        "Analisis log bypass dan patching kode otomatis",
        "Kontrol akses lanjutan (blokir & whitelist berdasarkan IP, path, geo, user-agent)",
        "Perlindungan DoS dan rate limiting",
        "Deteksi crawler & bot",
        "Manajemen domain dan pembaruan SSL",
        "Kontrol sensitivitas mesin ML",
        "Integrasi alur kerja Jira & Slack",
      ],
      cta: "Lindungi aplikasi web Anda",
    },
    "agentic-code-analysis": {
      tagline: "Temukan kerentanan di kode, sebelum penyerang menemukannya.",
      description:
        "Agentic Code Analysis memindai kode sumber, dependensi, infrastruktur sebagai kode, paket Android, dan image kontainer, lalu membagikan keterjangkauan ke agen lainnya.",
      capabilities: [
        "SAST",
        "SCA",
        "IaC",
        "APK",
        "Pemindaian image kontainer",
        "Pembuatan SBOM dan visibilitas rantai pasok",
        "Compliance mapper (penyelarasan framework)",
        "Hubungkan/putuskan repositori dan penjadwalan pemindaian",
        "Alur kerja remediasi siap PR",
        "Pemindaian berbasis ekstensi untuk alat developer",
      ],
      cta: "Amankan codebase Anda",
    },
    "agentic-dast": {
      tagline: "Uji aplikasi dan sistem seperti penyerang, secara aman dan berkelanjutan.",
      description:
        "Agentic DAST menghadirkan pengujian keamanan dinamis untuk aplikasi dan OS dengan terminal pemindaian langsung, manajemen host, dan asisten AI AXION. Lakukan triase temuan berdasarkan CVSS, ekspor laporan siap audit, dan uji ulang secara sinkron dengan agen SAST dan WAF.",
      capabilities: [
        "Dasbor DAST dan ringkasan kerentanan",
        "Manajemen host & kredensial",
        "Eksekusi pemindaian langsung dengan streaming real time",
        "Pengujian keamanan dinamis aplikasi dan OS",
        "Penghentian pemindaian dan kontrol sesi",
        "Laporan isu dan temuan dengan skor CVSS dan ekspor PDF",
        "Asisten AI DAST (AXION) untuk panduan remediasi",
        "Riwayat percakapan untuk alur kerja pentest",
      ],
      cta: "Jalankan uji keamanan langsung",
    },
    "api-security": {
      tagline: "Temukan setiap API. Klasifikasikan risiko. Teruskan eksposur ke hilir.",
      description:
        "API Security menginventarisasi endpoint shadow dan zombie, menjalankan pengujian API bertingkat dari probe pasif hingga BOLA, dan membagikan konteks eksposur ke SAST, DAST, dan WAF sehingga rute shadow masuk ke antrean berperingkat yang sama.",
      capabilities: [
        "Penemuan API dan koleksi host",
        "Klasifikasi endpoint shadow, zombie, dan sensitif",
        "Pengujian keamanan bertingkat (pasif, auth, BOLA)",
        "Pemindaian API otomatis dengan pelacakan isu",
      ],
      cta: "Perkuat API Anda",
    },
    "agentic-cloud-security": {
      tagline: "Amankan postur cloud sebelum miskonfigurasi menjadi pembobolan.",
      description:
        "Agentic Cloud Security memindai lingkungan cloud, kebijakan IAM, dan postur infrastruktur. Temuan berbagi konteks eksposur dengan SAST, WAF, dan Resolve sehingga bucket publik atau role dengan izin berlebih diperingkat dengan urgensi yang sama seperti celah kode.",
      capabilities: [
        "Inventaris aset multi-cloud dan dasbor postur",
        "Deteksi miskonfigurasi IAM dan izin berlebih",
        "Peringatan eksposur publik dan storage yang salah konfigurasi",
        "Pemeriksaan kebijakan ala CSPM di AWS, Azure, dan GCP",
        "Berbagi konteks cloud dengan agen SAST, DAST, dan WAF",
        "Bobot aset yang disarankan diverifikasi di Resolve, dengan override manual bila diperlukan",
        "Deteksi drift pada security group dan kebijakan jaringan",
        "Pemetaan kepatuhan untuk framework keamanan cloud",
      ],
      cta: "Amankan lingkungan cloud Anda",
    },
  },

  landing: {
    "agentic-waf": {
      heroEyebrow: "Perlindungan runtime · Modul agentik",
      heroHighlight: "dibangun untuk trafik langsung",
      heroDescription:
        "Pantau trafik produksi, blokir serangan secara real time, buat aturan WAF dari percakapan, dan bagikan konteks probe langsung ke SAST, DAST, dan Resolve secara otomatis.",
      heroImageAlt:
        "Dasbor Axiler Agentic WAF yang menampilkan pemindaian trafik, persentase serangan, deteksi mesin ML dan aturan, serta trafik yang diblokir dari waktu ke waktu",
      pills: [
        { label: "Pemantauan trafik langsung" },
        null,
        null,
        { label: "WAF multi-domain" },
      ],
      stats: [
        { value: "ML + aturan", label: "Dua mesin deteksi" },
        { label: "Sumber threat intel" },
        { value: "Real time", label: "Log dan investigasi" },
        { value: "Sinkron agen", label: "Konteks probe bersama" },
      ],
      features: [
        {
          eyebrow: "Laporan log",
          title: "Setiap request, dapat diperiksa hingga ke probe-nya",
          description:
            "Filter trafik serangan berdasarkan jenis, negara, dan status. Buka baris mana pun untuk memeriksa detail HTTP, tingkat keyakinan ML, asal klien, dan klasifikasi serangan yang cocok tanpa meninggalkan konsol WAF.",
          bullets: [
            "Rincian jenis serangan dan negara",
            "Log request dengan serangan, status, dan path",
            "Inspeksi request dengan keyakinan ML dan konteks klien",
          ],
          imageAlt:
            "Laporan log WAF dengan rincian jenis serangan, log request, dan panel inspeksi request yang menampilkan deteksi LFI dan keyakinan ML",
        },
        {
          eyebrow: "Investigasi",
          title: "Triase insiden dengan konteks yang bisa langsung ditindaklanjuti tim Anda",
          description:
            "Bekerja dari antrean terprioritas dengan tingkat keparahan, status, dan jumlah event. Tetapkan pemilik, tinjau timeline serangan, tarik threat intel, dan kirim ke Jira atau Slack dari tampilan investigasi yang sama.",
          bullets: [
            "Antrean triase dengan filter keparahan dan status",
            "Detail insiden, penugasan, dan timeline serangan",
            "Tiket Jira, peringatan Slack, dan laporan yang dapat diunduh",
          ],
          imageAlt:
            "Tampilan investigasi WAF dengan antrean triase, detail insiden, aksi Jira dan Slack, serta timeline serangan",
        },
        {
          title: "Bicara dengan WAF Anda. Deploy aturan dari percakapan.",
          description:
            "Jelaskan apa yang ingin Anda blokir dalam bahasa sehari-hari. AI rule generator mengubah maksud Anda menjadi kebijakan WAF siap deploy tanpa menulis aturan manual atau menebak sintaks.",
          bullets: [
            "Pembuatan aturan dengan bahasa alami",
            "Tinjau dan deploy dari satu alur kerja",
            "Respons lebih cepat saat rute sedang di-probe",
          ],
        },
        {
          title: "Blokir zero-day di edge sementara tim engineering merilis perbaikan",
          description:
            "Saat eksploit baru menyerang produksi, deploy virtual patch di WAF dalam hitungan menit. Trafik tetap terlindungi di edge selagi tim Anda memvalidasi dan menggabungkan perbaikan kode permanen.",
          bullets: [
            "Mitigasi cepat di edge tanpa menunggu siklus deploy",
            "Aturan terarah yang terikat pada rute atau parameter rentan",
            "Terkoordinasi dengan investigasi dan AI rule generator",
          ],
        },
        {
          eyebrow: "Konteks agentik",
          title: "Probe langsung menjadi konteks bersama untuk setiap agen",
          description:
            "Saat WAF melihat serangan pada sebuah rute, DAST tahu di mana harus menguji ulang, Resolve tahu apa yang harus diperingkat, dan bagian suite lainnya bertindak berdasarkan sinyal yang sama, bukan daftar blokir yang terpisah.",
          bullets: [
            "Konteks probe dibagikan di seluruh AppSec Suite",
            "Temuan terkorelasi di Axiler Resolve",
            "Persetujuan manusia sebelum remediasi berperingkat",
          ],
        },
      ],
      sastCorrelation: {
        eyebrow: "Korelasi WAF + SAST",
        title: "Korelasikan probe langsung dengan perbaikan kode dan remediasi di kedua sisi",
        description:
          "Hubungkan Agentic WAF dengan Agentic Code Analysis, dan probe runtime menjadi investigasi tingkat kode. Blokir serangan di edge, telusuri hingga ke file yang relevan, tinjau perbaikan buatan AI, dan buka PR tanpa kehilangan konteks produksi yang memicu pekerjaan tersebut.",
        requirement: "Hanya tersedia jika Agentic Code Analysis terhubung ke workspace WAF Anda.",
        wafEnd: {
          title: "Remediasi runtime",
          description:
            "Virtual patch dan aturan WAF yang dihasilkan melindungi rute rentan selagi tim engineering meninjau perbaikan. Trafik tetap diblokir di edge sejak probe dikonfirmasi.",
        },
        sastEnd: {
          title: "Remediasi kode",
          description:
            "Agentic Code Analysis memetakan parameter serangan ke file sumber yang relevan, menampilkan kode rentan vs kode yang sudah diperbaiki, dan memungkinkan Anda membuat PR dari alur kerja terkorelasi yang sama.",
        },
        steps: [
          {
            title: "Petakan probe ke file sumber",
            description:
              "Serangan SQL injection pada /vulnerabilities/sqli ditelusuri di seluruh repo Anda. Relation map menyoroti sqli, dao, services, dan utils, yaitu path yang harus diprioritaskan Agentic Code Analysis.",
            image: {
              title: "Analisis kode",
              alt: "Hasil analisis kode yang menampilkan kode SQL injection rentan dan yang sudah diperbaiki dengan aksi Create PR",
            },
          },
          {
            title: "Tinjau perbaikan dan terapkan ke kode",
            description:
              "Lihat kode rentan dan kode yang sudah di-patch berdampingan, validasi dampak bisnis, lalu buat pull request. Probe WAF yang memicu pekerjaan tetap tertaut sepanjang proses tinjauan.",
            image: {
              title: "Peta relasi",
              alt: "Relation map aturan yang dihasilkan, menautkan probe WAF SQL injection ke file sumber yang relevan di codebase",
            },
          },
        ],
        ctaLabel: "Jelajahi Agentic Code Analysis",
      },
      crawlerProtection: {
        eyebrow: "Deteksi crawler & bot",
        title: "Blokir crawler AI agar tidak menyalin konten Anda",
        description:
          "Hentikan GPTBot, ClaudeBot, dan crawler pelatihan AI lainnya agar tidak memanen halaman Anda, sambil tetap mengizinkan mesin pencari dan bot pemantauan yang Anda percayai. Agentic WAF mengklasifikasikan otomasi di edge sehingga konten tetap menjadi milik Anda.",
        bullets: [
          "Blokir user-agent scraper AI yang dikenal dan pola crawl yang mencurigakan",
          "Izinkan bot pencarian dan uptime yang sah dengan aturan terperinci",
          "Catat trafik crawler yang diblokir bersama event WAF lainnya",
        ],
        allowed: [null, null, "Monitor uptime"],
      },
      threatsEyebrow: "Cakupan runtime",
      threatsTitle: "Blokir serangan ala OWASP secara otomatis",
      threats: [
        {
          title: "Injeksi dan penyalahgunaan",
          description:
            "Hentikan SQL injection, XSS, dan payload berbasis perintah sebelum mencapai aplikasi dan API Anda.",
        },
        {
          title: "DoS dan rate limiting",
          description:
            "Lindungi endpoint dari banjir request, brute force, dan pola trafik abusif dengan batas yang dapat dikonfigurasi.",
        },
        {
          title: "Bot dan crawler",
          description:
            "Pisahkan otomasi berbahaya dari crawler yang sah dengan kontrol manajemen bot.",
        },
        {
          title: "Kontrol akses",
          description:
            "Blokir atau izinkan berdasarkan IP, path, geo, user-agent, dan direktori dengan kebijakan akses lanjutan.",
        },
        {
          description:
            "Mitigasi zero-day di edge sementara tim engineering merilis perbaikan kode.",
        },
        {
          title: "Operasional domain dan SSL",
          description:
            "Kelola banyak domain, sertifikat, dan pembaruan SSL dari konsol WAF yang sama.",
        },
      ],
      suiteTitle: "WAF adalah satu agen dalam stack yang terhubung",
      suiteDescription:
        "Agentic WAF membagikan sinyal serangan langsung ke Agentic Code Analysis, DAST, API Security, dan Cloud Security. Axiler Resolve memperingkat yang penting. Tim Anda menyetujui sekali, lalu memperbaiki dengan konteks lengkap.",
    },

    "agentic-code-analysis": {
      heroEyebrow: "Shift-left · Modul agentik",
      heroHighlight: "dari pemindaian hingga perbaikan ter-merge",
      heroDescription:
        "Pindai repositori untuk celah kode, secret yang bocor, CVE dependensi, dan miskonfigurasi IaC. Tinjau perbaikan yang disarankan AI, buat PR dengan satu klik, dan bagikan jalur keterjangkauan ke WAF, DAST, dan Resolve secara otomatis.",
      heroImageAlt:
        "Tinjauan kode Agentic Code Analysis yang menampilkan pemetaan CWE, perbandingan kode rentan vs kode yang diperbaiki, dan aksi Create PR untuk temuan open redirect",
      heroNote: "SAST · SCA · IaC · APK · Pemindaian image kontainer",
      featuresIntroTitle: "Keamanan shift-left yang membagikan keterjangkauan ke hilir",
      ctaSubtext:
        "Lihat SAST, SCA, IaC, APK, dan pemindaian image kontainer dalam demo yang disesuaikan dengan repo Anda.",
      pills: [
        { label: "SAST" },
        { label: "SCA" },
        { label: "IaC" },
        { label: "APK" },
        { label: "Pemindaian image kontainer" },
      ],
      stats: [
        { label: "Rilis perbaikan dari tinjauan kode" },
        { value: "Peta CWE", label: "Konteks temuan siap kepatuhan" },
        { value: "Secret", label: "Deteksi dan cabut token yang bocor" },
        { value: "Sinkron agen", label: "Keterjangkauan dibagikan ke hilir" },
      ],
      features: [
        {
          eyebrow: "SAST",
          title: "Tinjau temuan dengan konteks CWE, lalu rilis perbaikannya sebagai PR",
          description:
            "Setiap temuan dibuka dengan tingkat keparahan, pemetaan CWE dan OWASP, tingkat keyakinan, dampak, dan kemungkinan. Bandingkan kode rentan dengan perbaikan yang disarankan AI secara berdampingan, lalu buat pull request tanpa meninggalkan konsol SAST.",
          bullets: [
            "Metrik CWE, OWASP, dan risiko pada setiap temuan",
            "Kode rentan vs kode yang disarankan dalam satu panel",
            "Buat PR dari alur kerja tinjauan yang sama",
          ],
          imageAlt:
            "Detail temuan tinjauan kode dengan open redirect CWE-601, metrik risiko, dan tombol Create PR dengan kode saat ini vs kode yang disarankan",
        },
        {
          eyebrow: "SCA",
          title: "Prioritaskan CVE di seluruh pohon dependensi Anda",
          description:
            "Ringkasan pemindaian merinci temuan kritis, tinggi, sedang, dan rendah secara sekilas. Filter berdasarkan paket, CVE, atau tingkat keparahan, lalu telusuri versi terpasang vs versi perbaikan untuk setiap dependensi yang rentan.",
          bullets: [
            "Ringkasan pemindaian dengan rincian keparahan",
            "Cari berdasarkan paket, CVE, judul, atau file",
            "Versi terpasang dan versi perbaikan di setiap baris",
          ],
          imageAlt:
            "Ringkasan pemindaian kerentanan paket dengan 76 temuan dan tabel CVE pada bson, fsevents, minimist, dan dependensi lainnya",
        },
        {
          title: "Petakan rantai pasok Anda dengan grafik dependensi interaktif",
          description:
            "Hasilkan software bill of materials untuk setiap pemindaian. Jelajahi komponen, lisensi, dan kerentanan, lalu beralih ke force graph untuk melihat paket mana yang berada di jalur berisiko dalam pohon dependensi Anda.",
          bullets: [
            "420+ komponen terkatalog per pemindaian",
            "Node berkode warna sesuai tingkat keparahan",
            "Seret, zoom, dan klik untuk detail komponen",
          ],
          imageAlt:
            "Force graph dependensi SBOM yang menampilkan 420 komponen, 1.069 edge, dan node rentan yang disorot sesuai tingkat keparahan",
        },
        {
          title: "Petakan hasil pemindaian AppSec ke framework yang diminta auditor",
          description:
            "Compliance Mapper merangkum temuan SAST Anda terhadap kontrol CIS, ISO 27001, OWASP Top 10, PCI DSS, dan SOC 2. Lihat tingkat kelulusan, kontrol yang gagal, dan di mana remediasi akan berdampak besar sebelum musim audit.",
          bullets: [
            "Tampilan CIS v8, ISO 27001, OWASP, PCI DSS v4, dan SOC 2",
            "Jumlah lulus, gagal, dan total per framework",
            "Kontrol gagal teratas tertaut ke temuan pemindaian",
          ],
          imageAlt:
            "Dasbor Compliance Mapper yang menampilkan tingkat kelulusan CIS v8, ISO 27001, OWASP Top 10, PCI DSS v4, dan SOC 2 beserta kontrol gagal teratas",
        },
      ],
      highlightSection: {
        eyebrow: "Deteksi secret",
        title: "Cabut token yang bocor tanpa harus memasang alat lain",
        description:
          "Saat Axiler menemukan kredensial yang terekspos di repositori Anda, Anda dapat mencabut token aktif langsung dari alur kerja Secrets. Tanpa integrasi konsol AWS, tanpa konektor vault, dan tanpa pengaturan tambahan.",
        badge: "Tanpa integrasi",
        bullets: [
          "Deteksi private key, kredensial cloud, URI database, dan token API",
          "Cabut token yang disusupi dari platform, bukan dari alat terpisah",
          "Filter berdasarkan jenis detektor, keparahan, dan status verifikasi",
        ],
        imageAlt:
          "Tabel temuan secret yang menampilkan detektor PrivateKey, MongoDB, AWS, dan URI dengan keparahan kritis dan status belum terverifikasi",
        tags: [{ label: "Detektor bawaan" }],
      },
      sastCorrelation: {
        eyebrow: "Korelasi SAST + WAF",
        title: "Ubah probe langsung menjadi investigasi tingkat kode",
        description:
          "Hubungkan Agentic Code Analysis dengan Agentic WAF, dan serangan runtime menjadi tinjauan kode yang terprioritas. Telusuri probe hingga ke file yang relevan, tinjau perbaikan buatan AI, dan buka PR sementara virtual patch menjaga produksi tetap terlindungi.",
        requirement: "Hanya tersedia jika Agentic WAF terhubung ke workspace SAST Anda.",
        wafEnd: {
          title: "Remediasi runtime",
          description:
            "Virtual patch dan aturan WAF yang dihasilkan melindungi rute rentan selagi tim engineering meninjau perbaikan. Trafik tetap diblokir di edge sejak probe dikonfirmasi.",
        },
        sastEnd: {
          title: "Remediasi kode",
          description:
            "Agentic Code Analysis memetakan parameter serangan ke file sumber yang relevan, menampilkan kode rentan vs kode yang sudah diperbaiki, dan memungkinkan Anda membuat PR dari alur kerja terkorelasi yang sama.",
        },
        steps: [
          {
            title: "Petakan probe ke file sumber",
            description:
              "Serangan SQL injection pada rute live ditelusuri di seluruh repo Anda. Relation map menyoroti service, DAO, dan utilitas yang harus diprioritaskan Agentic Code Analysis untuk ditinjau.",
            image: {
              title: "Peta relasi",
              alt: "Relation map aturan yang dihasilkan, menautkan probe WAF SQL injection ke file sumber yang relevan di codebase",
            },
          },
          {
            title: "Tinjau perbaikan dan terapkan ke kode",
            description:
              "Lihat kode rentan dan kode yang sudah di-patch berdampingan, validasi dampak bisnis, lalu buat pull request. Probe WAF yang memicu pekerjaan tetap tertaut sepanjang proses tinjauan.",
            image: {
              title: "Analisis kode",
              alt: "Hasil analisis kode yang menampilkan kode SQL injection rentan dan yang sudah diperbaiki dengan aksi Create PR",
            },
          },
        ],
        ctaLabel: "Jelajahi Agentic WAF",
      },
      threatsEyebrow: "Cakupan shift-left",
      threatsTitle: "Pindai kode, dependensi, infrastruktur, paket, dan image",
      threats: [
        { title: "SAST", description: "Tinjau temuan pada kode sumber sebelum merge." },
        { title: "SCA", description: "Periksa paket dan dependensi yang rentan." },
        { title: "IaC", description: "Pindai infrastruktur sebagai kode untuk miskonfigurasi." },
        { title: "APK", description: "Pindai paket aplikasi Android." },
        { title: "Pemindaian image kontainer", description: "Pindai image kontainer untuk risiko yang diketahui." },
      ],
      suiteTitle: "Analisis kode adalah satu agen dalam stack yang terhubung",
      suiteDescription:
        "Agentic Code Analysis membagikan jalur keterjangkauan ke Agentic WAF, DAST, API Security, dan Cloud Security. Axiler Resolve memperingkat yang penting. Tim Anda menyetujui sekali, lalu memperbaiki dengan konteks lengkap.",
    },

    "agentic-dast": {
      heroEyebrow: "Pengujian dinamis · Modul agentik",
      heroHighlight: "bukti eksploit di staging",
      heroDescription:
        "Uji aplikasi yang berjalan dengan pemindaian langsung, lakukan triase setiap temuan berdasarkan CVSS, ekspor laporan siap audit, dan minta panduan remediasi dari asisten AXION. Siklus uji ulang menjaga SAST, WAF, dan Resolve tetap selaras setelah setiap perbaikan.",
      heroImageAlt:
        "Dasbor isu Agentic DAST yang menampilkan 33 kerentanan dengan rincian keparahan kritis, tinggi, sedang, rendah, dan info di seluruh target dan endpoint",
      heroNote: "Cakupan kerentanan hingga 95% · Keberhasilan validasi 94% · Asisten AXION",
      featuresIntroTitle: "Pengujian dinamis yang membagikan bukti eksploit ke hilir",
      ctaSubtext:
        "Lihat triase isu langsung, laporan kerentanan yang dapat diekspor, dan alur kerja pentest berpanduan AI dalam demo yang disesuaikan dengan lingkungan staging Anda.",
      pills: [
        { label: "Isu berdasarkan CVSS" },
        { label: "Laporan yang dapat diekspor" },
        { label: "Asisten AI AXION" },
        { label: "Sinkron uji ulang agen" },
      ],
      stats: [
        { value: "Hingga 95%", label: "Cakupan kerentanan aplikasi dan OS" },
        { label: "Tingkat keberhasilan validasi" },
      ],
      features: [
        {
          eyebrow: "Isu",
          title: "Triase setiap kerentanan di seluruh pemindaian dan target",
          description:
            "Tampilan Issues merangkum temuan dari setiap host dan sesi pemindaian. Urutkan berdasarkan CVSS, filter berdasarkan keparahan, dan lompat dari antrean ke konteks endpoint, metode, dan target tanpa kehilangan alur.",
          bullets: [
            "Ringkasan keparahan: kritis, tinggi, sedang, rendah, dan info",
            "Urutkan berdasarkan CVSS untuk memprioritaskan yang paling penting",
            "ID isu, target, metode, dan endpoint di setiap baris",
          ],
          imageAlt:
            "Daftar isu DAST dengan 33 kerentanan termasuk insecure file upload, SQL injection, dan blind SQLi pada target acme.com dan axiler.com",
        },
        {
          eyebrow: "Laporan kerentanan",
          title: "Laporan siap audit dengan proof of concept dan ekspor",
          description:
            "Buka temuan mana pun untuk melihat cerita lengkapnya: deskripsi, dampak bisnis, analisis teknis, dan proof of concept langkah demi langkah. Vektor CVSS, tingkat keyakinan, dan metadata pemindaian tetap terlampir untuk peninjau dan auditor.",
          bullets: [
            "Keyakinan, skor CVSS, dan vektor di setiap laporan",
            "Dampak, analisis teknis, dan langkah PoC yang dapat direproduksi",
            "Ekspor PDF untuk pemangku kepentingan dan alur kerja kepatuhan",
          ],
          imageAlt:
            "Laporan kerentanan DAST untuk RCE insecure file upload dengan CVSS 9.8, analisis teknis, dan langkah proof of concept",
        },
        {
          eyebrow: "Asisten AXION",
          title: "Tanyakan kepada asisten pentest AI tentang pemindaian, host, dan perbaikan",
          description:
            "DAST AI Assistant menjawab pertanyaan dalam bahasa sehari-hari tentang hasil pemindaian terbaru Anda, host mana yang memiliki temuan paling kritis, dan cara meremediasi laporan kerentanan tertentu.",
          bullets: [
            "Ringkas hasil pemindaian dan eksposur host kritis",
            "Jelaskan laporan kerentanan sesuai konteks",
            "Riwayat percakapan untuk alur kerja pentest",
          ],
          imageAlt:
            "Chat DAST AI Assistant dengan saran prompt untuk ringkasan pemindaian, host kritis, dan penjelasan kerentanan",
        },
      ],
      threatsEyebrow: "Cakupan dinamis",
      threatsTitle: "Uji aplikasi yang berjalan untuk celah yang benar-benar dieksploitasi penyerang",
      threats: [
        {
          title: "Serangan injeksi",
          description:
            "Temukan SQL injection, command injection, dan celah serupa dengan bukti eksploit di staging.",
        },
        {
          title: "Kontrol akses yang rusak",
          description:
            "Tangkap IDOR, eskalasi hak akses, dan insecure direct object reference pada rute live.",
        },
        {
          title: "Penyalahgunaan unggah file",
          description:
            "Deteksi unggahan tanpa batasan yang berujung pada remote code execution atau penempatan web shell.",
        },
        {
          title: "Celah autentikasi",
          description:
            "Ungkap alur login yang lemah, masalah sesi, dan kesalahan penanganan kredensial pada endpoint nyata.",
        },
        {
          title: "Cakupan API dan web",
          description:
            "Pindai host dengan kredensial terkelola di berbagai lingkungan dari satu konsol DAST.",
        },
        {
          title: "Kontrol pemindaian langsung",
          description:
            "Streaming pemindaian secara real time, hentikan sesi, dan uji ulang setelah setiap deploy.",
        },
      ],
      suiteTitle: "DAST adalah satu agen dalam stack yang terhubung",
      suiteDescription:
        "Agentic DAST membagikan bukti eksploit ke Agentic Code Analysis, WAF, API Security, dan Cloud Security. Axiler Resolve memperingkat yang penting. Tim Anda menyetujui sekali, lalu memperbaiki dengan konteks lengkap.",
    },

    "api-security": {
      heroEyebrow: "Eksposur API · Modul agentik",
      heroHighlight: "inventarisasi, uji, dan kelola",
      heroDescription:
        "Temukan API shadow dan zombie, jalankan pengujian keamanan bertingkat dari probe pasif hingga BOLA, dan bagikan konteks eksposur ke SAST, DAST, dan WAF sebelum miskonfigurasi mencapai produksi.",
      heroImageAlt:
        "Dasbor penemuan API Security dengan tab koleksi, endpoint sensitif, API shadow, dan API zombie di seluruh host yang terinventarisasi",
      heroNote: "Penemuan API · Pemindaian bertingkat · API shadow & zombie",
      featuresIntroTitle: "Visibilitas API yang membagikan eksposur ke hilir",
      ctaSubtext:
        "Lihat penemuan API dan pengujian keamanan otomatis dalam demo yang disesuaikan dengan permukaan API dan alur kerja engineering Anda.",
      pills: [{ label: "API shadow & zombie" }, { label: "Pemindaian API bertingkat" }],
      features: [
        {
          eyebrow: "Penemuan API",
          title: "Inventarisasi setiap endpoint, termasuk API shadow dan zombie",
          description:
            "Discovery mengelompokkan rute berdasarkan host, mengklasifikasikan parameter sensitif, dan menampilkan API yang Anda lupa masih aktif. Beralih antara tampilan koleksi, sensitif, shadow, dan zombie tanpa mengekspor ke spreadsheet.",
          bullets: [
            "Koleksi dikelompokkan per host dengan skor risiko dan trafik",
            "API shadow untuk rute yang tidak terdokumentasi atau tidak terduga",
            "API zombie untuk endpoint usang yang masih menerima panggilan",
          ],
          imageAlt:
            "Tampilan penemuan API dengan tab koleksi, sensitif, API shadow, dan API zombie serta tabel inventaris host",
        },
        {
          eyebrow: "Pengujian keamanan",
          title: "Jalankan pemindaian API bertingkat dari probe pasif hingga BOLA",
          description:
            "Security Testing menjalankan katalog pemeriksaan pada probe pasif Tier 0, rute terautentikasi Tier 1, dan pengujian BOLA serta mass-assignment Tier 2. Tinjau riwayat eksekusi, hasil langsung, dan jumlah isu per target.",
          bullets: [
            "Probe pasif header, metode, dan path Tier 0",
            "Pengujian token auth Tier 1 melalui alur login",
            "BOLA dan mass-assignment Tier 2 dengan dua identitas",
          ],
          imageAlt:
            "Dasbor pengujian keamanan API dengan tingkat pemindaian Tier 0, Tier 1, dan Tier 2 BOLA, riwayat eksekusi, dan hasil langsung",
        },
      ],
      threatsEyebrow: "Cakupan API",
      threatsTitle: "Amankan API sebelum eksposur menyebar",
      threats: [
        {
          title: "API shadow",
          description: "Temukan rute tak terdokumentasi sebelum penyerang memetakannya lebih dulu.",
        },
        {
          title: "Akses objek yang rusak",
          description: "Jalankan pengujian BOLA dan mass-assignment dengan identitas pengguna terpisah.",
        },
        {
          title: "Eksposur data sensitif",
          description: "Tandai endpoint dan parameter yang membawa kredensial atau PII.",
        },
        {
          title: "Auth dan pengujian bertingkat",
          description: "Beralih dari probe pasif ke skenario penyalahgunaan API terautentikasi.",
        },
      ],
      suiteTitle: "API Security adalah satu agen dalam stack yang terhubung",
      suiteDescription:
        "API Security membagikan konteks eksposur ke Agentic Code Analysis, WAF, DAST, dan Cloud Security. Axiler Resolve memperingkat yang penting. Tim Anda menyetujui sekali, lalu memperbaiki dengan konteks lengkap.",
    },

    "agentic-cloud-security": {
      heroEyebrow: "Postur cloud · Modul agentik",
      heroHighlight: "CSPM dengan konteks bersama",
      heroDescription:
        "Pindai AWS, Azure, dan GCP untuk miskonfigurasi IAM, storage publik, dan eksposur jaringan. Temuan cloud berbagi konteks dengan SAST, WAF, DAST, dan Resolve sehingga bucket publik diperingkat dengan urgensi yang sama seperti celah kode atau probe langsung.",
      heroNote: "CSPM multi-cloud · Tinjauan IAM · Eksposur publik · Bobot Resolve",
      featuresIntroTitle: "Postur cloud yang membagikan konteks eksposur ke hilir",
      ctaSubtext:
        "Lihat penilaian postur multi-cloud, antrean tinjauan IAM, dan verifikasi bobot aset Resolve dalam demo yang disesuaikan dengan lingkungan cloud Anda.",
      pills: [
        null,
        { label: "Miskonfigurasi IAM" },
        { label: "Eksposur publik" },
        { label: "Verifikasi bobot aset" },
      ],
      stats: [
        { label: "Postur AWS, Azure, dan GCP" },
        { label: "Pemeriksaan kebijakan lintas akun" },
        { label: "Deteksi role dengan hak berlebih" },
        { value: "Sinkron agen", label: "Konteks eksposur bersama" },
      ],
      features: [
        {
          eyebrow: "Dasbor postur",
          title: "Nilai postur di setiap akun cloud dalam satu tampilan",
          description:
            "Dasbor postur merangkum tingkat kelulusan, temuan terbuka, dan risiko per penyedia untuk AWS, Azure, dan GCP. Telusuri dari skor ringkasan ke miskonfigurasi yang paling penting.",
          bullets: [
            "Tingkat kelulusan keseluruhan dan rincian keparahan",
            "Skor postur dan temuan terbuka per penyedia",
            "Miskonfigurasi teratas diperingkat berdasarkan eksposur",
          ],
        },
        {
          eyebrow: "Tinjauan IAM",
          title: "Tangkap role dengan hak berlebih sebelum menjadi blast radius",
          description:
            "Tinjauan IAM menampilkan role dan pengguna dengan izin berlebih, access key usang, dan trust lintas akun yang berisiko. Setiap temuan menunjukkan cakupan kebijakan dan kapan identitas terakhir digunakan.",
          bullets: [
            "Role dan pengguna dengan hak berlebih dalam satu antrean",
            "Key usang dan hubungan trust yang berisiko",
            "Cakupan kebijakan di setiap baris",
          ],
        },
        {
          eyebrow: "Eksposur publik",
          title: "Temukan aset yang menghadap internet dan terkait dengan sinyal runtime",
          description:
            "Eksposur publik menyoroti storage terbuka, security group, dan load balancer yang menghadap internet. Temuan berkorelasi dengan probe WAF, hit DAST, dan saran bobot Resolve.",
          bullets: [
            "Bucket publik, security group, dan aset edge",
            "Sinyal WAF dan DAST tertaut pada resource yang sama",
            "Deteksi drift pada kebijakan jaringan",
          ],
        },
        {
          eyebrow: "Bobot Resolve",
          title: "Verifikasi bobot aset yang disarankan sebelum masuk ke antrean",
          description:
            "Resolve menyarankan bobot aset dari eksposur cloud, probe langsung, dan bukti eksploit. Tim Anda mengonfirmasi bahwa bobot tersebut valid atau menetapkan sendiri sebelum temuan diperingkat untuk remediasi.",
          bullets: [
            "Bobot yang disarankan dari eksposur dan konteks runtime",
            "Sinyal WAF, DAST, dan SAST yang terkorelasi terlampir",
            "Override manual saat konteks bisnis berbeda",
          ],
        },
      ],
      threatsEyebrow: "Cakupan cloud",
      threatsTitle: "Amankan postur cloud sebelum miskonfigurasi menjadi pembobolan",
      threats: [
        {
          title: "Storage publik",
          description: "Deteksi bucket dan blob yang dapat dibaca publik sebelum data bocor.",
        },
        {
          title: "IAM berlebih",
          description: "Tandai role dengan akses administrator dan kebijakan yang terlalu luas.",
        },
        {
          title: "Eksposur jaringan",
          description: "Tangkap security group terbuka dan layanan yang menghadap internet.",
        },
        {
          title: "Drift multi-cloud",
          description: "Lacak perubahan postur di seluruh akun AWS, Azure, dan GCP.",
        },
        {
          title: "Pemetaan kepatuhan",
          description: "Selaraskan temuan cloud dengan CIS, SOC 2, dan kontrol framework.",
        },
        {
          title: "Korelasi agen",
          description: "Bagikan eksposur cloud ke agen WAF, SAST, DAST, dan Resolve.",
        },
      ],
      suiteTitle: "Cloud Security adalah satu agen dalam stack yang terhubung",
      suiteDescription:
        "Agentic Cloud Security membagikan konteks eksposur ke Agentic Code Analysis, WAF, DAST, dan API Security. Axiler Resolve memperingkat yang penting. Tim Anda menyetujui sekali, lalu memperbaiki dengan konteks lengkap.",
    },
  },

  flows: {
    "agentic-waf": {
      hero: {
        nodes: [
          { label: "Trafik" },
          null,
          { label: "Aplikasi" },
          { label: "Diblokir" },
          { label: "Konteks bersama" },
        ],
      },
      features: {
        "log-report": {
          nodes: [
            { label: "Request langsung" },
            { label: "Laporan log" },
            { label: "Detail request" },
            { label: "Jenis serangan" },
            { label: "Negara" },
          ],
        },
        investigations: {
          nodes: [
            { label: "Peringatan" },
            { label: "Antrean triase" },
            { label: "Tetapkan pemilik" },
            null,
            { label: "Intel ancaman" },
            { label: "Laporan" },
          ],
        },
        "ai-rule-generator": {
          nodes: [
            null,
            { label: "Aturan AI" },
            { label: "Tinjau" },
            { label: "Deploy" },
            { label: "Cakupan" },
            { label: "Pratinjau trafik" },
          ],
        },
        "virtual-patching": {
          nodes: [
            { label: "Eksploit" },
            null,
            { label: "Diblokir di edge" },
            { label: "PR perbaikan kode" },
            { label: "Patch dicabut" },
          ],
        },
        "agentic-context": {
          nodes: [{ label: "Probe langsung" }, null, null, null, null],
        },
      },
    },

    "agentic-code-analysis": {
      hero: {
        nodes: [
          { label: "Kode" },
          { label: "Pindai" },
          { label: "Tinjau perbaikan" },
          null,
          { label: "Jalur terjangkau" },
          null,
        ],
      },
      features: {
        "sast": {
          nodes: [
            { label: "Temuan" },
            { label: "Pemetaan CWE" },
            { label: "Saran perbaikan" },
            { label: "Buat PR" },
            { label: "Metrik risiko" },
            null,
          ],
        },
        "sca": {
          nodes: [
            null,
            { label: "Pindai CVE" },
            { label: "Keparahan" },
            { label: "Versi perbaikan" },
            { label: "PR upgrade" },
          ],
        },
        "sbom-graph": {
          nodes: [
            { label: "Repositori" },
            null,
            { label: "Komponen" },
            { label: "Lisensi" },
            { label: "Jalur berisiko" },
          ],
        },
        "compliance-mapper": {
          nodes: [
            { label: "Temuan pindai" },
            null,
            { label: "Framework" },
            { label: "Kontrol gagal" },
            { label: "Laporan audit" },
          ],
        },
      },
    },

    "agentic-dast": {
      hero: {
        nodes: [
          { label: "Aplikasi + OS" },
          { label: "Pindai DAST" },
          { label: "Bukti eksploit" },
          { label: "AXION (opsional)" },
          { label: "Perbaiki & uji ulang" },
        ],
      },
      features: {
        issues: {
          nodes: [
            null,
            { label: "Isu" },
            { label: "Keparahan" },
            { label: "Bukti" },
            { label: "Pemilik" },
          ],
        },
        "vulnerability-reports": {
          nodes: [
            { label: "Pindai" },
            { label: "Laporan" },
            { label: "Ringkasan" },
            { label: "Ekspor" },
            { label: "Remediasi" },
            { label: "Uji ulang" },
          ],
        },
        "ai-assistant": {
          nodes: [
            { label: "Pertanyaan" },
            null,
            { label: "Jelaskan temuan" },
            { label: "Panduan perbaikan" },
            { label: "Uji ulang" },
          ],
        },
      },
    },

    "api-security": {
      hero: {
        lanes: ["Penemuan API", "Pengujian API"],
        nodes: [
          { label: "Trafik langsung" },
          { label: "Penemuan" },
          { label: "API shadow" },
          { label: "Inventaris API" },
          { label: "Uji bertingkat" },
          { label: "Temuan" },
        ],
      },
      features: {
        "api-discovery": {
          nodes: [
            { label: "Trafik langsung" },
            { label: "Penemuan" },
            { label: "Inventaris" },
            { label: "API shadow" },
            { label: "API zombie" },
          ],
        },
        "security-testing": {
          nodes: [
            null,
            null,
            { label: "Tier 1 auth" },
            null,
            { label: "Riwayat eksekusi" },
            { label: "Temuan" },
          ],
        },
      },
    },

    "agentic-cloud-security": {
      hero: {
        nodes: [
          null,
          { label: "Pindai CSPM" },
          { label: "Temuan" },
          { label: "Bobot eksposur" },
          null,
        ],
      },
      features: {
        "posture-dashboard": {
          nodes: [
            { label: "Akun cloud" },
            { label: "Skor postur" },
            { label: "Per penyedia" },
            { label: "Keparahan" },
            { label: "Miskonfigurasi teratas" },
          ],
        },
        "iam-review": {
          nodes: [
            { label: "Identitas" },
            { label: "Tinjauan IAM" },
            { label: "Hak berlebih" },
            { label: "Hak minimum" },
            { label: "Key usang" },
            { label: "Rotasi" },
          ],
        },
        "public-exposure": {
          nodes: [
            null,
            { label: "Pindai eksposur" },
            { label: "Bucket publik" },
            { label: "Port terbuka" },
            { label: "Sinyal WAF · DAST" },
          ],
        },
        "resolve-weight": {
          nodes: [
            { label: "Eksposur" },
            { label: "Bobot disarankan" },
            { label: "Sinyal" },
            { label: "Tim konfirmasi" },
            { label: "Antrean berperingkat" },
          ],
        },
      },
    },
  },
};
