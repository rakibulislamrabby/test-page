import type { ProductsOverlay } from "../types";

export const products: ProductsOverlay = {
  products: {
    "agentic-waf": {
      tagline: "Hentikan serangan sebelum ia sampai ke aplikasi anda.",
      description:
        "Agentic WAF ialah Web Application Firewall pintar anda, dibina untuk aplikasi moden, API dan persekitaran berbilang domain. Pantau trafik, sekat ancaman secara masa nyata, kongsi konteks probe dengan ejen lain dan siasat insiden tanpa meninggalkan platform.",
      capabilities: [
        "Papan pemuka WAF dengan keterlihatan peringkat domain",
        "Log dan pelaporan trafik masa nyata",
        "Siasatan insiden dengan risikan ancaman (VirusTotal, Shodan, AbuseIPDB, AlienVault, HoneyDB)",
        "AI rule generator: berbual dengan WAF dalam bahasa biasa dan laksanakan peraturan tersuai terus daripada perbualan",
        "Virtual Patching untuk tindak balas zero-day yang pantas",
        "Analisis log pintasan dan penampalan kod automatik",
        "Kawalan akses lanjutan (sekatan & senarai putih mengikut IP, path, geo, user-agent)",
        "Perlindungan DoS dan pengehadan kadar",
        "Pengesanan crawler & bot",
        "Pengurusan domain dan pembaharuan SSL",
        "Kawalan kepekaan enjin ML",
        "Integrasi aliran kerja Jira & Slack",
      ],
      cta: "Lindungi aplikasi web anda",
    },
    "agentic-code-analysis": {
      tagline: "Temui kerentanan dalam kod, sebelum penyerang menemuinya.",
      description:
        "Agentic Code Analysis mengimbas kod sumber, kebergantungan, infrastruktur sebagai kod, pakej Android dan imej kontena, kemudian berkongsi kebolehcapaian dengan ejen yang lain.",
      capabilities: [
        "SAST",
        "SCA",
        "IaC",
        "APK",
        "Pengimbasan imej kontena",
        "Penjanaan SBOM dan keterlihatan rantaian bekalan",
        "Compliance mapper (penjajaran rangka kerja)",
        "Sambung/putus repositori dan penjadualan imbasan",
        "Aliran kerja pemulihan sedia PR",
        "Imbasan berasaskan sambungan untuk alatan pembangun",
      ],
      cta: "Lindungi pangkalan kod anda",
    },
    "agentic-dast": {
      tagline: "Uji aplikasi dan sistem seperti penyerang, dengan selamat dan berterusan.",
      description:
        "Agentic DAST menyediakan pengujian keselamatan dinamik aplikasi dan OS dengan terminal imbasan langsung, pengurusan hos dan pembantu AI AXION. Triaj penemuan mengikut CVSS, eksport laporan sedia audit dan uji semula selaras dengan ejen SAST dan WAF.",
      capabilities: [
        "Papan pemuka DAST dan gambaran keseluruhan kerentanan",
        "Pengurusan hos & kelayakan",
        "Pelaksanaan imbasan langsung dengan penstriman masa nyata",
        "Pengujian keselamatan dinamik aplikasi dan OS",
        "Penamatan imbasan dan kawalan sesi",
        "Laporan isu dan penemuan dengan skor CVSS dan eksport PDF",
        "Pembantu AI DAST (AXION) untuk panduan pemulihan",
        "Sejarah perbualan untuk aliran kerja pentest",
      ],
      cta: "Jalankan ujian keselamatan langsung",
    },
    "api-security": {
      tagline: "Temui setiap API. Klasifikasikan risiko. Salurkan pendedahan ke hiliran.",
      description:
        "API Security menginventori endpoint shadow dan zombie, menjalankan ujian API berperingkat daripada probe pasif hingga BOLA, dan berkongsi konteks pendedahan dengan SAST, DAST dan WAF supaya laluan tersembunyi masuk ke baris gilir berperingkat yang sama.",
      capabilities: [
        "Penemuan API dan koleksi hos",
        "Klasifikasi endpoint shadow, zombie dan sensitif",
        "Pengujian keselamatan berperingkat (pasif, auth, BOLA)",
        "Imbasan API automatik dengan penjejakan isu",
      ],
      cta: "Perkukuh API anda",
    },
    "agentic-cloud-security": {
      tagline: "Lindungi postur cloud sebelum salah konfigurasi menjadi pencerobohan.",
      description:
        "Agentic Cloud Security mengimbas persekitaran cloud, polisi IAM dan postur infrastruktur. Penemuan berkongsi konteks pendedahan dengan SAST, WAF dan Resolve supaya bucket awam atau role yang terlalu permisif disusun dengan tahap kecemasan yang sama seperti kecacatan kod.",
      capabilities: [
        "Inventori aset berbilang cloud dan papan pemuka postur",
        "Pengesanan salah konfigurasi IAM dan kebenaran berlebihan",
        "Amaran pendedahan awam dan storan yang salah dikonfigurasi",
        "Semakan polisi gaya CSPM merentas AWS, Azure dan GCP",
        "Berkongsi konteks cloud dengan ejen SAST, DAST dan WAF",
        "Wajaran aset yang dicadangkan disahkan dalam Resolve, dengan penggantian manual apabila perlu",
        "Pengesanan drift pada security group dan polisi rangkaian",
        "Pemetaan pematuhan untuk rangka kerja keselamatan cloud",
      ],
      cta: "Lindungi persekitaran cloud anda",
    },
  },

  landing: {
    "agentic-waf": {
      heroEyebrow: "Perlindungan runtime · Modul agentik",
      heroHighlight: "dibina untuk trafik langsung",
      heroDescription:
        "Pantau trafik production, sekat serangan secara masa nyata, jana peraturan WAF daripada perbualan dan kongsi konteks probe langsung dengan SAST, DAST dan Resolve secara automatik.",
      heroImageAlt:
        "Papan pemuka Axiler Agentic WAF menunjukkan imbasan trafik, peratusan serangan, pengesanan enjin ML dan peraturan, serta trafik disekat mengikut masa",
      pills: [
        { label: "Pemantauan trafik langsung" },
        { label: "AI rule generator" },
        { label: "Virtual Patching" },
        { label: "WAF berbilang domain" },
      ],
      stats: [
        { value: "ML + peraturan", label: "Dwi enjin pengesanan" },
        { label: "Sumber risikan ancaman" },
        { value: "Masa nyata", label: "Log dan siasatan" },
        { value: "Segerak ejen", label: "Konteks probe dikongsi" },
      ],
      features: [
        {
          eyebrow: "Laporan log",
          title: "Setiap permintaan, boleh diperiksa hingga ke peringkat probe",
          description:
            "Tapis trafik serangan mengikut jenis, negara dan status. Buka mana-mana baris untuk memeriksa butiran HTTP, keyakinan ML, asal klien dan klasifikasi serangan yang sepadan tanpa meninggalkan konsol WAF.",
          bullets: [
            "Pecahan jenis serangan dan negara",
            "Log permintaan dengan serangan, status dan path",
            "Pemeriksaan permintaan dengan keyakinan ML dan konteks klien",
          ],
          imageAlt:
            "Laporan log WAF dengan pecahan jenis serangan, log permintaan dan panel pemeriksaan permintaan yang menunjukkan pengesanan LFI dan keyakinan ML",
        },
        {
          eyebrow: "Siasatan",
          title: "Triaj insiden dengan konteks yang boleh terus diambil tindakan oleh pasukan anda",
          description:
            "Bekerja daripada baris gilir mengikut keutamaan dengan tahap keterukan, status dan bilangan peristiwa. Tetapkan pemilik, semak garis masa serangan, dapatkan risikan ancaman dan hantar ke Jira atau Slack daripada paparan siasatan yang sama.",
          bullets: [
            "Baris gilir triaj dengan penapis keterukan dan status",
            "Butiran insiden, penugasan dan garis masa serangan",
            "Tiket Jira, amaran Slack dan laporan yang boleh dimuat turun",
          ],
          imageAlt:
            "Paparan siasatan WAF dengan baris gilir triaj, butiran insiden, tindakan Jira dan Slack, serta garis masa serangan",
        },
        {
          eyebrow: "AI rule generator",
          title: "Berbual dengan WAF anda. Laksanakan peraturan daripada perbualan.",
          description:
            "Terangkan apa yang ingin disekat dalam bahasa biasa. AI rule generator menukar niat anda kepada polisi WAF yang sedia dilaksanakan tanpa perlu menulis peraturan sendiri atau meneka sintaks.",
          bullets: [
            "Penciptaan peraturan dalam bahasa semula jadi",
            "Semak dan laksana dalam satu aliran kerja",
            "Tindak balas lebih pantas apabila laluan sedang diprob",
          ],
        },
        {
          eyebrow: "Virtual Patching",
          title: "Sekat zero-day di edge sementara pasukan kejuruteraan menyiapkan pembaikan",
          description:
            "Apabila eksploit baharu melanda production, laksanakan virtual patch pada WAF dalam beberapa minit. Trafik kekal dilindungi di edge sementara pasukan anda mengesahkan dan menggabungkan pembaikan kod kekal.",
          bullets: [
            "Mitigasi pantas di edge tanpa menunggu kitaran pelaksanaan",
            "Peraturan berskop yang terikat pada laluan atau parameter yang terdedah",
            "Selaras dengan siasatan dan AI rule generator",
          ],
        },
        {
          eyebrow: "Konteks agentik",
          title: "Probe langsung menjadi konteks bersama untuk setiap ejen",
          description:
            "Apabila WAF mengesan serangan pada sesuatu laluan, DAST tahu di mana perlu diuji semula, Resolve tahu apa yang perlu disusun, dan seluruh suite bertindak atas isyarat yang sama, bukan senarai sekatan yang terasing.",
          bullets: [
            "Konteks probe dikongsi merentas AppSec Suite",
            "Penemuan berkorelasi dalam Axiler Resolve",
            "Kelulusan manusia sebelum pemulihan mengikut keutamaan",
          ],
        },
      ],
      sastCorrelation: {
        eyebrow: "Korelasi WAF + SAST",
        title: "Korelasikan probe langsung dengan pembaikan kod dan pulihkan di kedua-dua hujung",
        description:
          "Sambungkan Agentic WAF dengan Agentic Code Analysis dan probe runtime menjadi siasatan peringkat kod. Sekat serangan di edge, jejakinya ke fail yang penting, semak pembaikan yang dijana AI dan buka PR tanpa kehilangan konteks production yang memulakan kerja tersebut.",
        requirement: "Hanya tersedia apabila Agentic Code Analysis disambungkan ke ruang kerja WAF anda.",
        wafEnd: {
          title: "Pemulihan runtime",
          description:
            "Virtual patch dan peraturan WAF yang dijana melindungi laluan yang terdedah sementara pasukan kejuruteraan menyemak pembaikan. Trafik kekal disekat di edge sejak probe disahkan.",
        },
        sastEnd: {
          title: "Pemulihan kod",
          description:
            "Agentic Code Analysis memetakan parameter serangan kepada fail sumber yang berkaitan, memaparkan kod terdedah berbanding kod yang dibaiki, dan membolehkan anda mencipta PR daripada aliran kerja berkorelasi yang sama.",
        },
        steps: [
          {
            title: "Petakan probe kepada fail sumber",
            description:
              "Serangan SQL injection pada /vulnerabilities/sqli dijejaki melalui repo anda. Peta hubungan menyerlahkan sqli, dao, services dan utils, iaitu laluan yang patut diutamakan oleh Agentic Code Analysis.",
            image: {
              title: "Analisis kod",
              alt: "Hasil analisis kod menunjukkan kod SQL injection yang terdedah dan yang telah dibaiki dengan tindakan Create PR",
            },
          },
          {
            title: "Semak pembaikan dan laksanakan ke kod",
            description:
              "Lihat kod terdedah dan kod yang ditampal bersebelahan, sahkan impak perniagaan, kemudian cipta pull request. Probe WAF yang mencetuskan kerja ini kekal terpaut sepanjang semakan.",
            image: {
              title: "Peta hubungan",
              alt: "Peta hubungan peraturan yang dijana, memautkan probe SQL injection WAF kepada fail sumber berkaitan dalam pangkalan kod",
            },
          },
        ],
        ctaLabel: "Terokai Agentic Code Analysis",
      },
      crawlerProtection: {
        eyebrow: "Pengesanan crawler & bot",
        title: "Sekat crawler AI daripada mengikis kandungan anda",
        description:
          "Hentikan GPTBot, ClaudeBot dan crawler latihan AI lain daripada menuai halaman anda sambil masih membenarkan enjin carian dan bot pemantauan yang anda percayai. Agentic WAF mengklasifikasikan automasi di edge supaya kandungan kekal milik anda.",
        bullets: [
          "Sekat user-agent pengikis AI yang diketahui dan corak crawl yang mencurigakan",
          "Benarkan bot carian dan bot uptime yang sah dengan peraturan terperinci",
          "Log trafik crawler yang disekat bersama peristiwa WAF lain",
        ],
        allowed: [null, null, "Pemantau uptime"],
      },
      threatsEyebrow: "Liputan runtime",
      threatsTitle: "Sekat serangan gaya OWASP secara automatik",
      threats: [
        {
          title: "Injection dan penyalahgunaan",
          description: "Hentikan SQL injection, XSS dan payload gaya command sebelum ia sampai ke aplikasi dan API anda.",
        },
        {
          title: "DoS dan pengehadan kadar",
          description: "Lindungi endpoint daripada banjiran, brute force dan corak trafik yang menyalahgunakan dengan had boleh dikonfigurasi.",
        },
        {
          title: "Bot dan crawler",
          description: "Asingkan automasi berniat jahat daripada crawler yang sah dengan kawalan pengurusan bot.",
        },
        {
          title: "Kawalan akses",
          description: "Sekat atau benarkan mengikut IP, path, geo, user-agent dan direktori dengan polisi akses lanjutan.",
        },
        {
          title: "Virtual Patching",
          description: "Mitigasi zero-day di edge sementara pasukan kejuruteraan menyiapkan pembaikan kod.",
        },
        {
          title: "Operasi domain dan SSL",
          description: "Urus berbilang domain, sijil dan pembaharuan SSL daripada konsol WAF yang sama.",
        },
      ],
      suiteTitle: "WAF ialah satu ejen dalam stack yang bersambung",
      suiteDescription:
        "Agentic WAF berkongsi isyarat serangan langsung dengan Agentic Code Analysis, DAST, API Security dan Cloud Security. Axiler Resolve menyusun apa yang penting. Pasukan anda meluluskan sekali, kemudian membaiki dengan konteks penuh.",
    },

    "agentic-code-analysis": {
      heroEyebrow: "Shift-left · Modul agentik",
      heroHighlight: "daripada imbasan hingga pembaikan digabungkan",
      heroDescription:
        "Imbas repositori untuk kecacatan kod, rahsia yang bocor, CVE dependencies dan salah konfigurasi IaC. Semak pembaikan yang dicadangkan AI, cipta PR dengan satu klik dan kongsi laluan yang boleh dicapai dengan WAF, DAST dan Resolve secara automatik.",
      heroImageAlt:
        "Semakan kod Agentic Code Analysis menunjukkan pemetaan CWE, perbandingan kod terdedah dengan kod yang dibaiki, dan tindakan Create PR untuk penemuan open redirect",
      heroNote: "SAST · SCA · IaC · APK · Pengimbasan imej kontena",
      featuresIntroTitle: "Keselamatan shift-left yang berkongsi kebolehcapaian ke hiliran",
      ctaSubtext:
        "Lihat SAST, SCA, IaC, APK dan pengimbasan imej kontena dalam demo yang disesuaikan dengan repo anda.",
      pills: [
        { label: "SAST" },
        { label: "SCA" },
        { label: "IaC" },
        { label: "APK" },
        { label: "Pengimbasan imej kontena" },
      ],
      stats: [
        { label: "Hantar pembaikan dari semakan kod" },
        { value: "Peta CWE", label: "Konteks penemuan sedia pematuhan" },
        { value: "Rahsia", label: "Kesan dan batalkan token bocor" },
        { value: "Segerak ejen", label: "Kebolehcapaian dikongsi ke hiliran" },
      ],
      features: [
        {
          eyebrow: "SAST",
          title: "Semak penemuan dengan konteks CWE, kemudian hantar pembaikan sebagai PR",
          description:
            "Setiap penemuan dibuka dengan keterukan, pemetaan CWE dan OWASP, keyakinan, impak dan kebarangkalian. Bandingkan kod terdedah dengan pembaikan yang dicadangkan AI secara bersebelahan, kemudian cipta pull request tanpa meninggalkan konsol SAST.",
          bullets: [
            "CWE, OWASP dan metrik risiko pada setiap penemuan",
            "Kod terdedah berbanding kod dicadangkan dalam satu panel",
            "Cipta PR daripada aliran kerja semakan yang sama",
          ],
          imageAlt:
            "Butiran penemuan semakan kod dengan open redirect CWE-601, metrik risiko dan butang Create PR dengan kod semasa berbanding kod dicadangkan",
        },
        {
          eyebrow: "SCA",
          title: "Utamakan CVE merentas pepohon dependencies anda",
          description:
            "Ringkasan imbasan memecahkan penemuan kritikal, tinggi, sederhana dan rendah dengan sekali imbas. Tapis mengikut pakej, CVE atau keterukan, kemudian teliti versi dipasang berbanding versi dibaiki bagi setiap dependency yang terdedah.",
          bullets: [
            "Ringkasan imbasan dengan pecahan keterukan",
            "Cari mengikut pakej, CVE, tajuk atau fail",
            "Versi dipasang dan versi dibaiki pada setiap baris",
          ],
          imageAlt:
            "Ringkasan imbasan kerentanan pakej dengan 76 penemuan dan jadual CVE merentas bson, fsevents, minimist dan dependencies lain",
        },
        {
          eyebrow: "SBOM",
          title: "Petakan rantaian bekalan anda dengan graf dependency interaktif",
          description:
            "Jana software bill of materials untuk setiap imbasan. Terokai komponen, lesen dan kerentanan, kemudian tukar ke force graph untuk melihat pakej mana yang berada pada laluan berisiko dalam pepohon dependencies anda.",
          bullets: [
            "420+ komponen dikatalogkan bagi setiap imbasan",
            "Nod berkod warna mengikut keterukan",
            "Seret, zum dan klik untuk butiran komponen",
          ],
          imageAlt:
            "Force graph dependency SBOM menunjukkan 420 komponen, 1,069 pautan dan nod terdedah yang diserlahkan mengikut keterukan",
        },
        {
          eyebrow: "Compliance mapper",
          title: "Petakan hasil imbasan AppSec kepada rangka kerja yang diminta juruaudit",
          description:
            "Compliance Mapper menghimpunkan penemuan SAST anda berbanding kawalan CIS, ISO 27001, OWASP Top 10, PCI DSS dan SOC 2. Lihat kadar lulus, kawalan yang gagal dan di mana pemulihan akan memberi kesan terbesar sebelum musim audit.",
          bullets: [
            "Paparan CIS v8, ISO 27001, OWASP, PCI DSS v4 dan SOC 2",
            "Bilangan lulus, gagal dan jumlah bagi setiap rangka kerja",
            "Kawalan paling banyak gagal dipautkan kembali ke penemuan imbasan",
          ],
          imageAlt:
            "Papan pemuka Compliance Mapper menunjukkan kadar lulus CIS v8, ISO 27001, OWASP Top 10, PCI DSS v4 dan SOC 2 dengan kawalan paling banyak gagal",
        },
      ],
      highlightSection: {
        eyebrow: "Pengesanan rahsia",
        title: "Batalkan token yang bocor tanpa perlu menyambung alat lain",
        description:
          "Apabila Axiler menemui kelayakan yang terdedah dalam repositori anda, anda boleh membatalkan token aktif terus daripada aliran kerja Secrets. Tiada integrasi konsol AWS, tiada penyambung vault dan tiada persediaan tambahan diperlukan.",
        badge: "Tiada integrasi diperlukan",
        bullets: [
          "Kesan private key, kelayakan cloud, URI pangkalan data dan token API",
          "Batalkan token yang terjejas daripada platform, bukan alat berasingan",
          "Tapis mengikut jenis pengesan, keterukan dan status pengesahan",
        ],
        imageAlt:
          "Jadual penemuan rahsia menunjukkan pengesan PrivateKey, MongoDB, AWS dan URI dengan keterukan kritikal dan status belum disahkan",
        tags: [{ label: "Pengesan terbina dalam" }],
      },
      sastCorrelation: {
        eyebrow: "Korelasi SAST + WAF",
        title: "Jadikan probe langsung sebagai siasatan peringkat kod",
        description:
          "Sambungkan Agentic Code Analysis dengan Agentic WAF dan serangan runtime menjadi semakan kod mengikut keutamaan. Jejaki probe ke fail yang penting, semak pembaikan yang dijana AI dan buka PR sementara virtual patch terus melindungi production.",
        requirement: "Hanya tersedia apabila Agentic WAF disambungkan ke ruang kerja SAST anda.",
        wafEnd: {
          title: "Pemulihan runtime",
          description:
            "Virtual patch dan peraturan WAF yang dijana melindungi laluan yang terdedah sementara pasukan kejuruteraan menyemak pembaikan. Trafik kekal disekat di edge sejak probe disahkan.",
        },
        sastEnd: {
          title: "Pemulihan kod",
          description:
            "Agentic Code Analysis memetakan parameter serangan kepada fail sumber yang berkaitan, memaparkan kod terdedah berbanding kod yang dibaiki, dan membolehkan anda mencipta PR daripada aliran kerja berkorelasi yang sama.",
        },
        steps: [
          {
            title: "Petakan probe kepada fail sumber",
            description:
              "Serangan SQL injection pada laluan langsung dijejaki melalui repo anda. Peta hubungan menyerlahkan services, DAO dan utiliti yang patut diutamakan oleh Agentic Code Analysis untuk semakan.",
            image: {
              title: "Peta hubungan",
              alt: "Peta hubungan peraturan yang dijana, memautkan probe SQL injection WAF kepada fail sumber berkaitan dalam pangkalan kod",
            },
          },
          {
            title: "Semak pembaikan dan laksanakan ke kod",
            description:
              "Lihat kod terdedah dan kod yang ditampal bersebelahan, sahkan impak perniagaan, kemudian cipta pull request. Probe WAF yang mencetuskan kerja ini kekal terpaut sepanjang semakan.",
            image: {
              title: "Analisis kod",
              alt: "Hasil analisis kod menunjukkan kod SQL injection yang terdedah dan yang telah dibaiki dengan tindakan Create PR",
            },
          },
        ],
        ctaLabel: "Terokai Agentic WAF",
      },
      threatsEyebrow: "Liputan shift-left",
      threatsTitle: "Imbas kod, kebergantungan, infrastruktur, pakej dan imej",
      threats: [
        { title: "SAST", description: "Semak penemuan kod sumber sebelum digabungkan." },
        { title: "SCA", description: "Periksa pakej dan kebergantungan yang terdedah." },
        { title: "IaC", description: "Imbas infrastruktur sebagai kod untuk salah konfigurasi." },
        { title: "APK", description: "Imbas pakej aplikasi Android." },
        { title: "Pengimbasan imej kontena", description: "Imbas imej kontena untuk risiko yang diketahui." },
      ],
      suiteTitle: "Analisis kod ialah satu ejen dalam stack yang bersambung",
      suiteDescription:
        "Agentic Code Analysis berkongsi laluan yang boleh dicapai dengan Agentic WAF, DAST, API Security dan Cloud Security. Axiler Resolve menyusun apa yang penting. Pasukan anda meluluskan sekali, kemudian membaiki dengan konteks penuh.",
    },

    "agentic-dast": {
      heroEyebrow: "Pengujian dinamik · Modul agentik",
      heroHighlight: "bukti eksploit di staging",
      heroDescription:
        "Prob aplikasi yang sedang berjalan dengan imbasan langsung, triaj setiap penemuan mengikut CVSS, eksport laporan sedia audit dan minta panduan pemulihan daripada pembantu AXION. Gelung ujian semula memastikan SAST, WAF dan Resolve kekal selaras selepas setiap pembaikan.",
      heroImageAlt:
        "Papan pemuka isu Agentic DAST menunjukkan 33 kerentanan dengan pecahan keterukan kritikal, tinggi, sederhana, rendah dan maklumat merentas sasaran dan endpoint",
      heroNote: "Sehingga 95% liputan kerentanan · 94% kejayaan pengesahan · Pembantu AXION",
      featuresIntroTitle: "Pengujian dinamik yang berkongsi bukti eksploit ke hiliran",
      ctaSubtext:
        "Lihat triaj isu langsung, laporan kerentanan yang boleh dieksport dan aliran kerja pentest berpandukan AI dalam demo yang disesuaikan dengan persekitaran staging anda.",
      pills: [
        { label: "Isu mengikut CVSS" },
        { label: "Laporan boleh dieksport" },
        { label: "Pembantu AI AXION" },
        { label: "Segerak ujian semula ejen" },
      ],
      stats: [
        { value: "Sehingga 95%", label: "Liputan kerentanan aplikasi dan OS" },
        { label: "Kadar kejayaan pengesahan" },
      ],
      features: [
        {
          eyebrow: "Isu",
          title: "Triaj setiap kerentanan merentas imbasan dan sasaran",
          description:
            "Paparan Issues menghimpunkan penemuan daripada setiap hos dan sesi imbasan. Susun mengikut CVSS, tapis mengikut keterukan dan lompat dari baris gilir ke konteks endpoint, method dan sasaran tanpa hilang jejak.",
          bullets: [
            "Ringkasan keterukan merentas kritikal, tinggi, sederhana, rendah dan maklumat",
            "Susun mengikut CVSS untuk mengutamakan yang paling penting",
            "Issue ID, sasaran, method dan endpoint pada setiap baris",
          ],
          imageAlt:
            "Senarai isu DAST dengan 33 kerentanan termasuk muat naik fail tidak selamat, SQL injection dan blind SQLi merentas sasaran acme.com dan axiler.com",
        },
        {
          eyebrow: "Laporan kerentanan",
          title: "Laporan sedia audit dengan proof of concept dan eksport",
          description:
            "Buka mana-mana penemuan untuk cerita penuh: penerangan, impak perniagaan, analisis teknikal dan proof of concept langkah demi langkah. Vektor CVSS, keyakinan dan metadata imbasan kekal dilampirkan untuk penyemak dan juruaudit.",
          bullets: [
            "Keyakinan, skor CVSS dan vektor pada setiap laporan",
            "Impak, analisis teknikal dan langkah PoC yang boleh diulang",
            "Eksport PDF untuk pihak berkepentingan dan aliran kerja pematuhan",
          ],
          imageAlt:
            "Laporan kerentanan DAST untuk RCE muat naik fail tidak selamat dengan CVSS 9.8, analisis teknikal dan langkah proof of concept",
        },
        {
          eyebrow: "Pembantu AXION",
          title: "Tanya pembantu pentest AI tentang imbasan, hos dan pembaikan",
          description:
            "DAST AI Assistant menjawab soalan dalam bahasa biasa tentang hasil imbasan terkini anda, hos mana yang mempunyai penemuan kritikal terbanyak dan cara memulihkan laporan kerentanan tertentu.",
          bullets: [
            "Ringkaskan hasil imbasan dan pendedahan hos kritikal",
            "Terangkan laporan kerentanan mengikut konteks",
            "Sejarah perbualan untuk aliran kerja pentest",
          ],
          imageAlt:
            "Sembang DAST AI Assistant dengan gesaan cadangan untuk ringkasan imbasan, hos kritikal dan penerangan kerentanan",
        },
      ],
      threatsEyebrow: "Liputan dinamik",
      threatsTitle: "Uji aplikasi yang berjalan untuk kecacatan yang benar-benar dieksploitasi penyerang",
      threats: [
        {
          title: "Serangan injection",
          description: "Temui SQL injection, command injection dan kecacatan serupa dengan bukti eksploit di staging.",
        },
        {
          title: "Kawalan akses yang rosak",
          description: "Kesan IDOR, peningkatan keistimewaan dan insecure direct object reference pada laluan langsung.",
        },
        {
          title: "Penyalahgunaan muat naik fail",
          description: "Kesan muat naik tanpa sekatan yang membawa kepada pelaksanaan kod jarak jauh atau penempatan web shell.",
        },
        {
          title: "Kecacatan pengesahan",
          description: "Dedahkan aliran log masuk yang lemah, isu sesi dan kesilapan pengendalian kelayakan pada endpoint sebenar.",
        },
        {
          title: "Liputan API dan web",
          description: "Imbas hos dengan kelayakan terurus merentas persekitaran daripada satu konsol DAST.",
        },
        {
          title: "Kawalan imbasan langsung",
          description: "Strim imbasan secara masa nyata, tamatkan sesi dan uji semula selepas setiap pelaksanaan.",
        },
      ],
      suiteTitle: "DAST ialah satu ejen dalam stack yang bersambung",
      suiteDescription:
        "Agentic DAST berkongsi bukti eksploit dengan Agentic Code Analysis, WAF, API Security dan Cloud Security. Axiler Resolve menyusun apa yang penting. Pasukan anda meluluskan sekali, kemudian membaiki dengan konteks penuh.",
    },

    "api-security": {
      heroEyebrow: "Pendedahan API · Modul agentik",
      heroHighlight: "inventori, uji dan tadbir",
      heroDescription:
        "Temui API shadow dan zombie, jalankan ujian keselamatan berperingkat daripada probe pasif hingga BOLA, dan kongsi konteks pendedahan dengan SAST, DAST dan WAF sebelum salah konfigurasi sampai ke production.",
      heroImageAlt:
        "Papan pemuka penemuan API Security dengan tab collections, endpoint sensitif, shadow API dan zombie API merentas hos yang diinventori",
      heroNote: "Penemuan API · Imbasan berperingkat · Shadow & zombie API",
      featuresIntroTitle: "Keterlihatan API yang berkongsi pendedahan ke hiliran",
      ctaSubtext:
        "Lihat penemuan API dan pengujian keselamatan automatik dalam demo yang disesuaikan dengan permukaan API dan aliran kerja kejuruteraan anda.",
      pills: [{ label: "Shadow & zombie API" }, { label: "Imbasan API berperingkat" }],
      features: [
        {
          eyebrow: "Penemuan API",
          title: "Inventori setiap endpoint, termasuk shadow dan zombie API",
          description:
            "Discovery mengumpulkan laluan mengikut hos, mengklasifikasikan parameter sensitif dan mendedahkan API yang anda terlupa masih aktif. Tukar antara paparan collections, sensitive, shadow dan zombie tanpa mengeksport ke hamparan.",
          bullets: [
            "Collections dikumpulkan mengikut hos dengan skor risiko dan trafik",
            "Shadow API untuk laluan yang tidak didokumenkan atau tidak dijangka",
            "Zombie API untuk endpoint lapuk yang masih menerima panggilan",
          ],
          imageAlt:
            "Paparan penemuan API dengan tab collections, sensitive, shadow API dan zombie API serta jadual inventori hos",
        },
        {
          eyebrow: "Pengujian keselamatan",
          title: "Jalankan imbasan API berperingkat daripada probe pasif hingga BOLA",
          description:
            "Security Testing menjalankan katalog semakan merentas probe pasif Tier 0, laluan berpengesahan Tier 1, serta ujian BOLA dan mass-assignment Tier 2. Semak sejarah larian, hasil langsung dan bilangan isu bagi setiap sasaran.",
          bullets: [
            "Tier 0: probe pasif header, method dan path",
            "Tier 1: ujian auth token melalui aliran log masuk",
            "Tier 2: BOLA dan mass-assignment dengan dua identiti",
          ],
          imageAlt:
            "Papan pemuka pengujian keselamatan API dengan peringkat imbasan Tier 0, Tier 1 dan Tier 2 BOLA, sejarah larian dan hasil langsung",
        },
      ],
      threatsEyebrow: "Liputan API",
      threatsTitle: "Lindungi API sebelum pendedahan merebak",
      threats: [
        {
          title: "Shadow API",
          description: "Temui laluan tidak didokumenkan sebelum penyerang memetakannya terlebih dahulu.",
        },
        {
          title: "Akses objek yang rosak",
          description: "Jalankan ujian BOLA dan mass-assignment dengan identiti pengguna yang berasingan.",
        },
        {
          title: "Pendedahan data sensitif",
          description: "Tandakan endpoint dan parameter yang membawa kelayakan atau PII.",
        },
        {
          title: "Pengujian auth dan berperingkat",
          description: "Beralih daripada probe pasif kepada senario penyalahgunaan API berpengesahan.",
        },
      ],
      suiteTitle: "API Security ialah satu ejen dalam stack yang bersambung",
      suiteDescription:
        "API Security berkongsi konteks pendedahan dengan Agentic Code Analysis, WAF, DAST dan Cloud Security. Axiler Resolve menyusun apa yang penting. Pasukan anda meluluskan sekali, kemudian membaiki dengan konteks penuh.",
    },

    "agentic-cloud-security": {
      heroEyebrow: "Postur cloud · Modul agentik",
      heroHighlight: "CSPM dengan konteks bersama",
      heroDescription:
        "Imbas AWS, Azure dan GCP untuk salah konfigurasi IAM, storan awam dan pendedahan rangkaian. Penemuan cloud berkongsi konteks dengan SAST, WAF, DAST dan Resolve supaya bucket awam disusun dengan tahap kecemasan yang sama seperti kecacatan kod atau probe langsung.",
      heroNote: "CSPM berbilang cloud · Semakan IAM · Pendedahan awam · Wajaran Resolve",
      featuresIntroTitle: "Postur cloud yang berkongsi konteks pendedahan ke hiliran",
      ctaSubtext:
        "Lihat pemarkahan postur berbilang cloud, baris gilir semakan IAM dan pengesahan wajaran aset Resolve dalam demo yang disesuaikan dengan persekitaran cloud anda.",
      pills: [
        null,
        { label: "Salah konfigurasi IAM" },
        { label: "Pendedahan awam" },
        { label: "Sahkan wajaran aset" },
      ],
      stats: [
        { value: "Berbilang cloud", label: "Postur AWS, Azure dan GCP" },
        { label: "Semakan polisi merentas akaun" },
        { label: "Pengesanan role berkeistimewaan lebih" },
        { value: "Segerak ejen", label: "Konteks pendedahan dikongsi" },
      ],
      features: [
        {
          eyebrow: "Papan pemuka postur",
          title: "Nilai postur setiap akaun cloud dalam satu paparan",
          description:
            "Papan pemuka postur menghimpunkan kadar lulus, penemuan terbuka dan risiko peringkat penyedia untuk AWS, Azure dan GCP. Teliti daripada skor ringkasan hingga ke salah konfigurasi yang paling penting.",
          bullets: [
            "Kadar lulus keseluruhan dan pecahan keterukan",
            "Skor postur dan penemuan terbuka bagi setiap penyedia",
            "Salah konfigurasi utama disusun mengikut pendedahan",
          ],
        },
        {
          eyebrow: "Semakan IAM",
          title: "Kesan role berkeistimewaan lebih sebelum ia meluaskan kesan kerosakan",
          description:
            "Semakan IAM mendedahkan role dan pengguna dengan kebenaran berlebihan, access key yang lapuk dan kepercayaan merentas akaun yang berisiko. Setiap penemuan menunjukkan skop polisi dan bila identiti itu terakhir digunakan.",
          bullets: [
            "Role dan pengguna berkeistimewaan lebih dalam satu baris gilir",
            "Kunci lapuk dan hubungan kepercayaan berisiko",
            "Skop polisi pada setiap baris",
          ],
        },
        {
          eyebrow: "Pendedahan awam",
          title: "Temui aset yang terdedah ke internet dan dipautkan kepada isyarat runtime",
          description:
            "Pendedahan awam menyerlahkan storan terbuka, security group dan load balancer yang menghadap internet. Penemuan dikorelasikan dengan probe WAF, hasil DAST dan cadangan wajaran Resolve.",
          bullets: [
            "Bucket awam, security group dan aset edge",
            "Isyarat WAF dan DAST yang dipautkan pada sumber yang sama",
            "Pengesanan drift pada polisi rangkaian",
          ],
        },
        {
          eyebrow: "Wajaran Resolve",
          title: "Sahkan wajaran aset yang dicadangkan sebelum ia masuk ke baris gilir",
          description:
            "Resolve mencadangkan wajaran aset berdasarkan pendedahan cloud, probe langsung dan bukti eksploit. Pasukan anda mengesahkan wajaran itu atau menetapkan wajaran sendiri sebelum penemuan disusun untuk pemulihan.",
          bullets: [
            "Wajaran dicadangkan daripada pendedahan dan konteks runtime",
            "Isyarat WAF, DAST dan SAST berkorelasi dilampirkan",
            "Penggantian manual apabila konteks perniagaan berbeza",
          ],
        },
      ],
      threatsEyebrow: "Liputan cloud",
      threatsTitle: "Lindungi postur cloud sebelum salah konfigurasi menjadi pencerobohan",
      threats: [
        {
          title: "Storan awam",
          description: "Kesan bucket dan blob yang boleh dibaca umum sebelum data bocor.",
        },
        {
          title: "Lebihan IAM",
          description: "Tandakan role dengan akses pentadbir dan polisi yang terlalu luas.",
        },
        {
          title: "Pendedahan rangkaian",
          description: "Kesan security group yang terbuka dan perkhidmatan yang menghadap internet.",
        },
        {
          title: "Drift berbilang cloud",
          description: "Jejaki perubahan postur merentas akaun AWS, Azure dan GCP.",
        },
        {
          title: "Pemetaan pematuhan",
          description: "Selaraskan penemuan cloud dengan CIS, SOC 2 dan kawalan rangka kerja.",
        },
        {
          title: "Korelasi ejen",
          description: "Kongsi pendedahan cloud dengan ejen WAF, SAST, DAST dan Resolve.",
        },
      ],
      suiteTitle: "Cloud Security ialah satu ejen dalam stack yang bersambung",
      suiteDescription:
        "Agentic Cloud Security berkongsi konteks pendedahan dengan Agentic Code Analysis, WAF, DAST dan API Security. Axiler Resolve menyusun apa yang penting. Pasukan anda meluluskan sekali, kemudian membaiki dengan konteks penuh.",
    },
  },

  flows: {
    "agentic-waf": {
      hero: {
        nodes: [{ label: "Trafik" }, null, { label: "Aplikasi" }, { label: "Disekat" }, { label: "Konteks bersama" }],
      },
      features: {
        "log-report": {
          nodes: [
            { label: "Permintaan langsung" },
            { label: "Laporan log" },
            { label: "Butiran permintaan" },
            { label: "Jenis serangan" },
            { label: "Negara" },
          ],
        },
        investigations: {
          nodes: [
            { label: "Amaran" },
            { label: "Baris gilir triaj" },
            { label: "Tetapkan pemilik" },
            null,
            { label: "Risikan ancaman" },
            { label: "Laporan" },
          ],
        },
        "ai-rule-generator": {
          nodes: [
            { label: "Gesaan" },
            { label: "Peraturan AI" },
            { label: "Semak" },
            { label: "Laksana" },
            { label: "Skop" },
            { label: "Pratonton trafik" },
          ],
        },
        "virtual-patching": {
          nodes: [
            { label: "Eksploit" },
            { label: "Virtual patch" },
            { label: "Disekat di edge" },
            { label: "PR pembaikan kod" },
            { label: "Patch ditamatkan" },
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
          { label: "Kod" },
          { label: "Imbas" },
          { label: "Semak pembaikan" },
          null,
          { label: "Laluan boleh dicapai" },
          null,
        ],
      },
      features: {
        "sast": {
          nodes: [
            { label: "Penemuan" },
            { label: "Pemetaan CWE" },
            { label: "Pembaikan dicadangkan" },
            null,
            { label: "Metrik risiko" },
            null,
          ],
        },
        "sca": {
          nodes: [
            null,
            { label: "Imbasan CVE" },
            { label: "Keterukan" },
            { label: "Versi dibaiki" },
            { label: "PR naik taraf" },
          ],
        },
        "sbom-graph": {
          nodes: [
            { label: "Repositori" },
            null,
            { label: "Komponen" },
            { label: "Lesen" },
            { label: "Laluan berisiko" },
          ],
        },
        "compliance-mapper": {
          nodes: [
            { label: "Penemuan imbasan" },
            null,
            { label: "Rangka kerja" },
            { label: "Kawalan gagal" },
            { label: "Laporan audit" },
          ],
        },
      },
    },
    "agentic-dast": {
      hero: {
        nodes: [
          { label: "Aplikasi + OS" },
          { label: "Imbasan DAST" },
          { label: "Bukti eksploit" },
          { label: "AXION (pilihan)" },
          { label: "Baiki & uji semula" },
        ],
      },
      features: {
        issues: {
          nodes: [
            { label: "Sasaran" },
            { label: "Isu" },
            { label: "Keterukan" },
            { label: "Bukti" },
            { label: "Pemilik" },
          ],
        },
        "vulnerability-reports": {
          nodes: [
            { label: "Imbas" },
            { label: "Laporan" },
            { label: "Ringkasan" },
            { label: "Eksport" },
            { label: "Pemulihan" },
            { label: "Uji semula" },
          ],
        },
        "ai-assistant": {
          nodes: [
            { label: "Soalan" },
            null,
            { label: "Terangkan penemuan" },
            { label: "Panduan pembaikan" },
            { label: "Uji semula" },
          ],
        },
      },
    },
    "api-security": {
      hero: {
        nodes: [
          { label: "Trafik langsung" },
          { label: "Pengesanan" },
          null,
          { label: "Inventori API" },
          { label: "Ujian berperingkat" },
          { label: "Penemuan" },
        ],
        lanes: ["Pengesanan API", "Pengujian API"],
      },
      features: {
        "api-discovery": {
          nodes: [
            { label: "Trafik langsung" },
            { label: "Pengesanan" },
            { label: "Inventori" },
            null,
            null,
          ],
        },
        "security-testing": {
          nodes: [
            null,
            null,
            null,
            null,
            { label: "Sejarah larian" },
            { label: "Penemuan" },
          ],
        },
      },
    },
    "agentic-cloud-security": {
      hero: {
        nodes: [
          null,
          { label: "Imbasan CSPM" },
          { label: "Penemuan" },
          { label: "Wajaran pendedahan" },
          null,
        ],
      },
      features: {
        "posture-dashboard": {
          nodes: [
            { label: "Akaun cloud" },
            { label: "Skor postur" },
            { label: "Ikut penyedia" },
            { label: "Keterukan" },
            { label: "Salah konfigurasi utama" },
          ],
        },
        "iam-review": {
          nodes: [
            { label: "Identiti" },
            { label: "Semakan IAM" },
            { label: "Keistimewaan lebih" },
            { label: "Keistimewaan minimum" },
            { label: "Kunci lapuk" },
            { label: "Putar" },
          ],
        },
        "public-exposure": {
          nodes: [
            { label: "Internet" },
            { label: "Imbasan pendedahan" },
            { label: "Bucket awam" },
            { label: "Port terbuka" },
            { label: "Isyarat WAF · DAST" },
          ],
        },
        "resolve-weight": {
          nodes: [
            { label: "Pendedahan" },
            { label: "Wajaran dicadangkan" },
            { label: "Isyarat" },
            { label: "Pasukan sahkan" },
            { label: "Baris gilir berperingkat" },
          ],
        },
      },
    },
  },
};
