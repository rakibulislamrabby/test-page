import type { SolutionsOverlay } from "../types";

export const solutions: SolutionsOverlay = {
  pages: {
    "agentic-waf": {
      category: "Masa jalan & kod",
      tagline: "Hentikan serangan sebelum ia sampai ke aplikasi anda.",
      title: "Hentikan serangan",
      titleAccent: "sebelum sampai ke aplikasi anda.",
      sub: "Agentic WAF memantau trafik langsung, menyiasat permintaan yang mencurigakan dan menulis peraturan baharu bersama anda, supaya pasukan anda menyekat serangan sebenar tanpa tenggelam dalam amaran.",
      pills: ["Pemantauan trafik langsung", "Virtual Patching", "Penjana peraturan AI"],
      without: [
        "Peraturan statik terlepas corak serangan baharu",
        "Setiap permintaan yang disekat jatuh kepada penganalisis",
        "Zero-day menunggu keluaran kod seterusnya",
      ],
      with: [
        "Ejen membuat triaj trafik langsung mengikut konteks",
        "Siasatan tiba diperkaya dengan risikan ancaman",
        "Virtual patch melindungi CVE yang diketahui serta-merta",
      ],
      challenges: [
        {
          title: "Serangan berubah lebih pantas daripada peraturan",
          text: "WAF berasaskan tandatangan menyekat muatan lama dan membiarkan varian baharu terus melepasi.",
        },
        {
          title: "Kelesuan amaran menenggelamkan ancaman sebenar",
          text: "Beribu-ribu permintaan disekat setiap hari, tanpa gambaran jelas yang mana benar-benar penting.",
        },
        {
          title: "Tampalan ketinggalan di belakang pendedahan",
          text: "CVE kritikal sudah diketahui umum lama sebelum pembaikan kod sampai ke pengeluaran.",
        },
      ],
      steps: [
        {
          title: "Pantau",
          text: "Setiap permintaan diperiksa dan dilog dengan jenis serangan, asal dan sasaran.",
          tag: "Trafik langsung",
        },
        {
          title: "Siasat",
          text: "Aktiviti mencurigakan menjadi kes, diperkaya dengan reputasi IP dan risikan hos.",
          tag: "Risikan ancaman",
        },
        {
          title: "Bertindak",
          text: "Sekat, hadkan kadar atau gunakan virtual patch. Huraikan peraturan baharu dalam bahasa biasa dan semak dahulu.",
          tag: "Penjana peraturan",
        },
        {
          title: "Kongsi",
          text: "Serangan yang disekat dan cubaan pintasan disalurkan ke SAST, DAST dan Resolve sebagai konteks dikongsi.",
          tag: "Konteks dikongsi",
        },
      ],
      flow: {
        nodes: [
          { label: "Trafik" },
          null,
          { label: "Aplikasi" },
          { label: "Disekat" },
          { label: "Konteks dikongsi" },
        ],
      },
      capabilities: [
        {
          title: "Perlindungan OWASP Top 10",
          text: "Sekat corak serangan biasa dan tersuai di pinggir.",
        },
        {
          title: "DoS & had kadar",
          text: "Lindungi aplikasi daripada banjir trafik dan penyalahgunaan.",
        },
        {
          title: "Pengurusan bot & perangkak",
          text: "Asingkan bot baik daripada automasi berniat jahat.",
        },
        {
          title: "Virtual Patching",
          text: "Kurangkan risiko zero-day tanpa menunggu keluaran.",
        },
        {
          title: "Siasatan risikan ancaman",
          text: "Kes diperkaya dengan reputasi IP dan data hos.",
        },
        {
          title: "Penjana peraturan AI",
          text: "Berbual dengan WAF dan gunakan peraturan terus daripada perbualan.",
        },
      ],
      roles: [
        {
          title: "SOC & tindak balas insiden",
          text: "Kes diperkaya, log langsung dan amaran Jira atau Slack untuk setiap insiden.",
        },
        {
          title: "Pasukan AppSec",
          text: "Lihat kelemahan peringkat kod yang benar-benar sedang diuji oleh penyerang.",
        },
        {
          title: "Pasukan platform",
          text: "Jalankan WAF dan SSL berbilang domain dari satu konsol.",
        },
      ],
      product: { label: "Terokai Agentic WAF" },
    },

    "agentic-code-analysis": {
      category: "Masa jalan & kod",
      tagline: "Temui kerentanan dalam kod, sebelum penyerang.",
      title: "Temui kerentanan dalam kod",
      titleAccent: "sebelum ia dikeluarkan.",
      sub: "Agentic Code Analysis menyemak kod sumber, kebergantungan, infrastruktur, pakej Android dan imej kontena sebelum kod sampai ke pengeluaran.",
      pills: ["SAST", "SCA", "IaC", "APK", "Pengimbasan imej kontena"],
      without: [
        "Semakan keselamatan berlaku selepas keluaran",
        "Token yang bocor kekal sah sehingga seseorang perasan",
        "Penemuan tiba tanpa pembaikan",
      ],
      with: [
        "Setiap perubahan disemak mengikut konteks",
        "Rahsia terdedah ditanda dan dibatalkan",
        "Pull request pembaikan sedia untuk digabungkan",
      ],
      challenges: [
        {
          title: "Semakan tidak dapat menyaingi commit",
          text: "Pasukan keselamatan tidak dapat menyemak setiap perubahan secara manual merentas setiap repositori.",
        },
        {
          title: "Rahsia terlepas masuk ke repositori",
          text: "Kunci API dan token di-commit, disalin antara projek dan dilupakan.",
        },
        {
          title: "Kebergantungan membawa risiko tersembunyi",
          text: "Pakej sumber terbuka membawa CVE yang diketahui ke dalam rantaian bekalan perisian anda.",
        },
      ],
      steps: [
        {
          title: "Imbas",
          text: "Kod diimbas daripada sambungan IDE dan saluran paip CI pada setiap perubahan.",
        },
        {
          title: "Analisis",
          text: "Ejen menyemak penemuan SAST, SCA, IaC, APK dan imej kontena dalam satu laluan.",
          tag: "Lima jenis imbasan",
        },
        {
          title: "Baiki",
          text: "Cadangan pembaikan ditulis dan dibuka sebagai pull request untuk disemak.",
          tag: "Cipta PR",
        },
        {
          title: "Sahkan",
          text: "Pembaikan yang digabungkan diimbas semula, dan baki risiko disalurkan ke Resolve.",
          tag: "Konteks dikongsi",
        },
      ],
      flow: {
        nodes: [
          { label: "Kod" },
          { label: "Imbas" },
          { label: "Semak pembaikan" },
          null,
          { label: "Laluan boleh dicapai" },
          null,
        ],
      },
      capabilities: [
        {
          title: "SAST",
          text: "Semak penemuan kod sumber sebelum digabungkan.",
        },
        {
          title: "SCA",
          text: "Periksa pakej dan kebergantungan yang terdedah.",
        },
        {
          title: "IaC",
          text: "Imbas infrastruktur sebagai kod untuk salah konfigurasi.",
        },
        {
          title: "APK",
          text: "Imbas pakej aplikasi Android.",
        },
        {
          title: "Pengimbasan imej kontena",
          text: "Imbas imej kontena untuk risiko yang diketahui.",
        },
        {
          title: "Pemetaan pematuhan",
          text: "Selaraskan penemuan dengan rangka kerja kawal selia dan industri.",
        },
      ],
      roles: [
        {
          title: "DevSecOps & kejuruteraan",
          text: "Penemuan dalam IDE dan CI, dengan pembaikan dilampirkan.",
        },
        {
          title: "Pasukan AppSec",
          text: "Satu paparan risiko kod merentas setiap repositori.",
        },
        {
          title: "CISO & GRC",
          text: "Penemuan kod dipetakan kepada rangka kerja yang anda laporkan.",
        },
      ],
      product: { label: "Terokai Agentic Code Analysis" },
    },

    "agentic-dast": {
      category: "Masa jalan & kod",
      tagline: "Uji aplikasi dan sistem seperti penyerang, dengan selamat dan berterusan.",
      title: "Uji seperti penyerang,",
      titleAccent: "dengan selamat dan berterusan.",
      sub: "Agentic DAST mengimbas aplikasi dan hos yang sedang berjalan mengikut jadual anda, membuat triaj isu mengikut CVSS dengan bukti, dan membimbing pasukan anda melalui setiap pembaikan.",
      pills: ["Triaj isu mengikut CVSS", "Laporan kerentanan", "Pembantu AI"],
      without: [
        "Pentest berlaku setahun sekali",
        "Laporan tiba sebagai PDF statik",
        "Penemuan tiada bukti kebolehan eksploit",
      ],
      with: [
        "Imbasan berjalan berterusan terhadap sasaran langsung",
        "Isu disusun mengikut CVSS dengan bukti",
        "Pembantu AI membimbing setiap pembaikan",
      ],
      challenges: [
        {
          title: "Ujian sekali-sekala cepat lapuk",
          text: "Pentest tahunan meninggalkan titik buta berbulan-bulan antara satu laporan dengan yang seterusnya.",
        },
        {
          title: "Pengimbas membanjiri pasukan dengan hingar",
          text: "Keputusan yang tidak disahkan menenggelamkan isu yang benar-benar boleh dieksploitasi.",
        },
        {
          title: "Hos tertinggal tampalan",
          text: "Kerentanan OS dan perkhidmatan bertimbun antara tetingkap penyelenggaraan.",
        },
      ],
      steps: [
        {
          title: "Sasar",
          text: "Susun hos dan kelayakan merentas setiap persekitaran yang anda uji.",
          tag: "Hos",
        },
        {
          title: "Imbas",
          text: "Imbasan langsung dijalankan terhadap aplikasi yang sedang berjalan dengan output penstriman.",
          tag: "Terminal langsung",
        },
        {
          title: "Triaj",
          text: "Isu disusun mengikut CVSS dan tiba dengan bukti permintaan dan respons.",
          tag: "Triaj CVSS",
        },
        {
          title: "Pulihkan",
          text: "Pembantu AI mencadangkan pembaikan, dan ujian semula mengesahkan ia telah ditutup.",
          tag: "Pembantu AXION",
        },
      ],
      flow: {
        nodes: [
          { label: "Aplikasi + OS" },
          { label: "Imbasan DAST" },
          { label: "Bukti eksploit" },
          { label: "AXION (pilihan)" },
          { label: "Baiki & uji semula" },
        ],
      },
      capabilities: [
        {
          title: "Ujian aplikasi dinamik",
          text: "Imbasan langsung terhadap aplikasi yang sedang berjalan.",
        },
        {
          title: "Pengurusan hos & kelayakan",
          text: "Susun sasaran imbasan merentas persekitaran.",
        },
        {
          title: "Aliran kerja penembusan langsung",
          text: "Terminal imbasan penstriman untuk ujian masa nyata.",
        },
        {
          title: "Pembantu penembusan AI",
          text: "Pemulihan berpandu daripada penemuan DAST.",
        },
        {
          title: "Pelaporan kerentanan",
          text: "Isu yang diutamakan dengan tahap keterukan dan bukti.",
        },
        {
          title: "Pengurusan tampalan OS",
          text: "Panduan tampalan untuk kerentanan peringkat hos.",
        },
      ],
      roles: [
        {
          title: "Pasukan ujian keselamatan",
          text: "Liputan berterusan antara penglibatan manual.",
        },
        {
          title: "Pasukan AppSec",
          text: "Isu boleh dieksploitasi dengan bukti, disusun mengikut keterukan.",
        },
        {
          title: "IT & infrastruktur",
          text: "Kerentanan hos dan OS dengan panduan tampalan.",
        },
      ],
      product: { label: "Terokai Agentic DAST" },
    },

    "api-security": {
      category: "Pendedahan",
      tagline: "Temui setiap API. Klasifikasikan risiko. Salurkan pendedahan ke hiliran.",
      title: "Temui setiap API,",
      titleAccent: "kemudian uji mengikut risiko.",
      sub: "API Security menemui titik akhir yang anda tahu dan yang anda tidak tahu, mengklasifikasikan risikonya dan mengujinya mengikut peringkat supaya pendedahan disalurkan terus ke baris gilir berperingkat anda.",
      pills: ["Penemuan API", "Imbasan API berperingkat", "API bayangan & zombi"],
      without: [
        "Titik akhir tanpa dokumentasi dan tanpa pemilik",
        "Setiap API diuji dengan cara yang sama, atau tidak langsung",
        "Risiko API dijejak dalam hamparan",
      ],
      with: [
        "API bayangan dan zombi ditemui",
        "Kedalaman ujian dipadankan dengan setiap peringkat risiko",
        "Isu API dalam baris gilir berperingkat yang sama",
      ],
      challenges: [
        {
          title: "Anda tidak boleh melindungi apa yang anda tidak nampak",
          text: "Titik akhir bayangan dan yang dilupakan kekal aktif lama selepas tiada siapa mengingatinya.",
        },
        {
          title: "Data sensitif tersembunyi di depan mata",
          text: "Titik akhir mendedahkan data peribadi dan pengesahan yang lemah tanpa disedari sesiapa.",
        },
        {
          title: "Ujian tidak berskala dengan keluaran",
          text: "Ujian API manual tidak dapat menyaingi penggunaan mingguan.",
        },
      ],
      steps: [
        {
          title: "Temui",
          text: "Titik akhir ditemui daripada trafik langsung dan spesifikasi, termasuk API bayangan.",
          tag: "Penemuan API",
        },
        {
          title: "Klasifikasi",
          text: "Setiap API diberi skor untuk data sensitif, jurang pengesahan dan pendedahan.",
          tag: "Peringkat risiko",
        },
        {
          title: "Uji",
          text: "Ujian automatik dijalankan pada kedalaman yang sepadan dengan setiap peringkat risiko.",
          tag: "Imbasan berperingkat",
        },
        {
          title: "Jejak",
          text: "Isu API diurus sehingga ditutup dan dikongsi dengan WAF dan Resolve.",
          tag: "Konteks dikongsi",
        },
      ],
      flow: {
        lanes: ["Penemuan API", "Ujian API"],
        nodes: [
          { label: "Trafik langsung" },
          { label: "Penemuan" },
          { label: "API bayangan" },
          { label: "Inventori API" },
          { label: "Ujian berperingkat" },
          { label: "Dapatan" },
        ],
      },
      capabilities: [
        {
          title: "Penemuan API",
          text: "Temui titik akhir tanpa dokumentasi dan yang dilupakan.",
        },
        {
          title: "API bayangan & zombi",
          text: "Dedahkan titik akhir yang sepatutnya tidak lagi aktif.",
        },
        {
          title: "Klasifikasi risiko API",
          text: "Skor data sensitif, jurang pengesahan dan pendedahan.",
        },
        {
          title: "Ujian keselamatan berperingkat",
          text: "Ujian automatik terhadap katalog API anda.",
        },
        {
          title: "Pengurusan isu API",
          text: "Jejak dan pulihkan kerentanan khusus API.",
        },
        {
          title: "Konteks pendedahan dikongsi",
          text: "Risiko API menyalurkan peraturan WAF dan penyusunan Resolve.",
        },
      ],
      roles: [
        {
          title: "Pasukan AppSec",
          text: "Paparan berperingkat risiko bagi setiap API yang anda dedahkan.",
        },
        {
          title: "DevSecOps & kejuruteraan",
          text: "Ujian API yang menyaingi setiap keluaran.",
        },
        {
          title: "Pasukan platform",
          text: "Katalog langsung titik akhir dan pemiliknya.",
        },
      ],
      product: { label: "Terokai API Security" },
    },

    "agentic-cloud-security": {
      category: "Pendedahan",
      tagline: "Lindungi postur awan sebelum salah konfigurasi menjadi pelanggaran.",
      title: "Tutup salah konfigurasi awan",
      titleAccent: "sebelum menjadi pelanggaran.",
      sub: "Agentic Cloud Security menjejak postur merentas akaun anda, menyemak IAM untuk akses berisiko dan menemui pendedahan awam, diberi pemberat mengikut nilai setiap aset.",
      pills: ["Papan pemuka postur", "Semakan IAM", "Pendedahan awam"],
      without: [
        "Hanyutan tidak disedari antara audit",
        "Identiti berkeistimewaan berlebihan bertimbun",
        "Setiap salah konfigurasi kelihatan sama mendesak",
      ],
      with: [
        "Postur dijejak merentas akaun",
        "IAM disemak untuk akses berisiko",
        "Pendedahan disusun mengikut pemberat aset",
      ],
      challenges: [
        {
          title: "Awan berubah setiap hari",
          text: "Sumber baharu dan suntingan dasar mencipta pendedahan lebih pantas daripada yang dapat dikesan oleh semakan manual.",
        },
        {
          title: "Identiti ialah perimeter baharu",
          text: "Peranan berkeistimewaan berlebihan mengubah kesilapan kecil menjadi insiden serius.",
        },
        {
          title: "Penemuan tiada konteks perniagaan",
          text: "Baldi awam berisi aset pemasaran tidak sama dengan baldi yang menyimpan data pelanggan.",
        },
      ],
      steps: [
        {
          title: "Sambung",
          text: "Bawa akaun awan anda ke dalam satu papan pemuka postur.",
          tag: "Postur",
        },
        {
          title: "Nilai",
          text: "Ejen memeriksa perkhidmatan untuk salah konfigurasi dan hanyutan.",
          tag: "Salah konfigurasi",
        },
        {
          title: "Semak",
          text: "IAM disemak untuk akses berisiko dan pendedahan awam ditanda.",
          tag: "Semakan IAM",
        },
        {
          title: "Timbang",
          text: "Pemberat aset dihantar ke Resolve supaya risiko awan disusun bersama kod dan masa jalan.",
          tag: "Pemberat Resolve",
        },
      ],
      flow: {
        nodes: [
          null,
          { label: "Imbasan CSPM" },
          { label: "Penemuan" },
          { label: "Pemberat pendedahan" },
          null,
        ],
      },
      capabilities: [
        {
          title: "Papan pemuka postur",
          text: "Postur awan merentas akaun dalam satu paparan.",
        },
        {
          title: "Semakan IAM",
          text: "Temui identiti berkeistimewaan berlebihan dan akses berisiko.",
        },
        {
          title: "Pendedahan awam",
          text: "Sumber yang boleh dicapai dari internet, ditanda.",
        },
        {
          title: "Pemberat Resolve",
          text: "Nilai aset menyalurkan baris gilir pemulihan berperingkat.",
        },
      ],
      roles: [
        {
          title: "Pasukan platform & awan",
          text: "Postur, IAM dan pendedahan di satu tempat.",
        },
        {
          title: "Pasukan AppSec",
          text: "Konteks awan bersebelahan penemuan kod dan masa jalan.",
        },
        {
          title: "CISO & GRC",
          text: "Gambaran jelas risiko awan untuk setiap semakan.",
        },
      ],
      product: { label: "Terokai Cloud Security" },
    },

    "axiler-resolve": {
      category: "Triaj",
      tagline: "Satu baris gilir berperingkat merentas Athena dan pengimbas yang sudah anda miliki.",
      title: "Satu baris gilir berperingkat",
      titleAccent: "merentas setiap pengimbas.",
      sub: "Axiler Resolve menyerap penemuan daripada Athena dan alat yang sudah anda miliki, menggabungkan pendua, mengesahkan pemberat aset bersama pasukan anda dan menyusun keutamaan apa yang perlu dibaiki dahulu.",
      pills: ["Penyerapan pihak ketiga", "Korelasi rentas alat", "Kelulusan manusia"],
      without: [
        "Penemuan berselerak merentas alat berasingan",
        "Isu yang sama dilaporkan berulang kali",
        "Keutamaan ditetapkan oleh keterukan semata-mata",
      ],
      with: [
        "Penemuan Athena dan pihak ketiga di satu tempat",
        "Pendua digabungkan menjadi satu penemuan",
        "Disusun mengikut kebolehan eksploit dan pemberat aset",
      ],
      challenges: [
        {
          title: "Terlalu banyak alat, tiada satu paparan",
          text: "Setiap pengimbas mempunyai konsol, format dan tunggakan tersendiri.",
        },
        {
          title: "Keterukan bukan keutamaan",
          text: "CVE kritikal pada perkhidmatan yang tidak digunakan kurang penting berbanding CVE sederhana pada API pembayaran anda.",
        },
        {
          title: "Automasi tanpa kelulusan",
          text: "Pasukan tidak akan mempercayai pembaikan yang sampai ke pengeluaran tanpa semakan manusia.",
        },
      ],
      steps: [
        {
          title: "Serap",
          text: "Ejen Athena dan pengimbas pihak ketiga menghantar penemuan ke dalam Resolve.",
          tag: "Snyk · Semgrep · lagi",
        },
        {
          title: "Korelasi",
          text: "Penemuan sepadan daripada alat berbeza digabungkan menjadi satu rekod.",
          tag: "Korelasi",
        },
        {
          title: "Timbang & susun",
          text: "Resolve mencadangkan pemberat aset, pasukan anda mengesahkannya dan baris gilir disusun.",
          tag: "Pemberat aset",
        },
        {
          title: "Luluskan",
          text: "Pembaikan dihalakan dengan konteks penuh dan dilaksanakan hanya selepas kelulusan manusia.",
          tag: "Manusia dalam gelung",
        },
      ],
      flow: {
        nodes: [
          { label: "Pengimbas" },
          null,
          { label: "Baris gilir berperingkat" },
          { label: "Pemberat aset" },
          { label: "Kelulusan manusia" },
        ],
      },
      capabilities: [
        {
          title: "Penyerapan pihak ketiga",
          text: "Sambungkan Snyk, Semgrep dan alat yang sudah anda miliki.",
        },
        {
          title: "Korelasi rentas alat",
          text: "Gabungkan output ejen dan penemuan luaran ke dalam satu paparan.",
        },
        {
          title: "Pengesahan pemberat aset",
          text: "Resolve mencadangkan pemberat, pasukan anda mengesahkannya.",
        },
        {
          title: "Penetapan keutamaan mengikut konteks",
          text: "Susun mengikut kebolehan eksploit, kebolehcapaian dan impak.",
        },
        {
          title: "Kelulusan manusia dalam gelung",
          text: "Pembaikan dilaksanakan hanya selepas pasukan anda meluluskannya.",
        },
        {
          title: "Baris gilir pemulihan berperingkat",
          text: "Satu baris gilir yang digunakan oleh seluruh pasukan anda.",
        },
      ],
      roles: [
        {
          title: "Pasukan AppSec",
          text: "Satu baris gilir dan bukannya satu konsol bagi setiap pengimbas.",
        },
        {
          title: "CISO & GRC",
          text: "Risiko disusun mengikut apa yang penting kepada perniagaan.",
        },
        {
          title: "Ketua kejuruteraan",
          text: "Pembaikan tiba dengan konteks dan pemilik yang jelas.",
        },
      ],
      product: { label: "Terokai Axiler Resolve" },
    },
  },
};
