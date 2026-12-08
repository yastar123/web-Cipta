# Product Requirements Document (PRD) — webCipta

| Properti | Detail |
|---|---|
| Produk | Situs web pemasaran dan akuisisi prospek webCipta Digital Agency |
| Dokumen | PRD kondisi aktual (as-built) |
| Bahasa utama | Bahasa Indonesia |
| Domain produksi yang dikonfigurasi | `https://www.webcipta.my.id` |
| Framework | Next.js App Router, React, TypeScript |
| Versi acuan | Kode proyek saat PRD ini ditulis; harga dan klaim pemasaran perlu diverifikasi pemilik |

## 1. Ringkasan Produk

webCipta adalah situs pemasaran digital agency yang menawarkan pembuatan website, toko online, aplikasi mobile, bot/otomasi, company profile, landing page, serta desain UI/UX. Situs dirancang untuk pengunjung bisnis di Lampung dan seluruh Indonesia. Tujuan utamanya adalah menjelaskan layanan dan kredibilitas agensi, menampilkan karya, menjawab pertanyaan calon klien, serta mengarahkan pengunjung untuk berkonsultasi melalui WhatsApp atau email.

Produk saat ini berupa situs publik tanpa akun pengguna, dashboard klien, transaksi, atau CMS yang terlihat di kode aplikasi. Sebagian konten disimpan statis di kode. Terdapat halaman pemasaran layanan dan lokasi, galeri portfolio yang dapat difilter, blog, FAQ, kontak eksternal, animasi, dan newsletter footer berbasis state di browser.

## 2. Latar Belakang dan Masalah Pengguna

Calon klien yang ingin membangun aset digital biasanya perlu:

1. Memahami layanan mana yang sesuai dengan kebutuhan bisnisnya.
2. Memperkirakan rentang harga, durasi, teknologi, dan cakupan pekerjaan.
3. Memastikan vendor terlihat kredibel melalui portfolio, statistik, dan penjelasan proses.
4. Menjangkau vendor dengan cepat tanpa proses pendaftaran yang panjang.
5. Mendapatkan informasi praktis tentang website, SEO, otomasi, dan teknologi sebelum menghubungi vendor.

Situs menjawab kebutuhan tersebut melalui halaman layanan, portfolio, penjelasan proses, FAQ, artikel edukasi, dan tautan konsultasi.

## 3. Tujuan Produk

### 3.1 Tujuan bisnis

- Menghasilkan prospek konsultasi untuk jasa webCipta.
- Meningkatkan kepercayaan calon klien terhadap pengalaman dan kemampuan tim.
- Menjelaskan layanan, nilai, cakupan, dan perkiraan harga awal.
- Mendukung pencarian organik untuk kata kunci layanan dan lokasi.
- Menyediakan jalur komunikasi yang sederhana dan mudah digunakan di perangkat mobile.

### 3.2 Tujuan pengguna

- Menemukan layanan yang sesuai dengan jenis proyek.
- Melihat contoh pekerjaan relevan dan hasil yang diklaim.
- Mengetahui cara kerja serta informasi awal harga dan jadwal.
- Meminta konsultasi gratis melalui WhatsApp/email.
- Membaca panduan dasar untuk mengambil keputusan terkait website, SEO, dan otomasi.

### 3.3 Indikator keberhasilan yang disarankan

Implementasi belum menunjukkan dashboard KPI atau event funnel khusus. Untuk evaluasi produk, ukur:

- Klik CTA WhatsApp per halaman dan per perangkat.
- Jumlah prospek yang benar-benar memulai percakapan atau mengirim formulir.
- Rasio kunjungan halaman layanan ke klik konsultasi.
- Interaksi filter, pagination, dan klik situs live pada portfolio.
- Pembacaan artikel dan perpindahan dari artikel menuju layanan/kontak.
- Performa halaman, Core Web Vitals, dan tingkat kesalahan navigasi.

Angka target ditentukan setelah baseline analitik dan periode pengukuran disepakati.

## 4. Pengguna Sasaran

### 4.1 Pemilik usaha kecil dan menengah

Membutuhkan company profile, landing page, atau toko online; sensitif terhadap anggaran, waktu pengerjaan, dan kemudahan komunikasi.

### 4.2 Tim perusahaan atau organisasi

Membutuhkan website korporat, portal, sistem khusus, aplikasi mobile, integrasi, atau dukungan purnajual.

### 4.3 Pemilik bisnis yang beriklan

Membutuhkan landing page yang mendukung kampanye Google Ads, Facebook Ads, atau TikTok Ads dan pelacakan konversi.

### 4.4 Pengunjung yang sedang mencari edukasi

Membaca blog untuk memahami harga, memilih vendor, SEO, company profile, atau bot bisnis sebelum menghubungi penyedia jasa.

### 4.5 Cakupan geografis

- Fokus lokal: Bandar Lampung dan wilayah Lampung.
- Cakupan pemasaran yang dinyatakan: seluruh Indonesia, termasuk halaman khusus Jakarta.

## 5. Ruang Lingkup Produk

### 5.1 Termasuk dalam produk saat ini

- Homepage sebagai landing page agensi.
- Navigasi desktop dan menu overlay mobile.
- Hero dengan statistik, CTA, animasi, dan logo klien berjalan.
- Galeri karya terpilih di homepage.
- Galeri portfolio penuh dengan kategori dan pagination.
- Halaman pemasaran layanan.
- Halaman SEO lokal/geografis.
- FAQ homepage.
- Blog indeks dan lima artikel statis.
- CTA konsultasi ke WhatsApp, tautan email, alamat, dan media sosial.
- Newsletter footer dengan validasi email di sisi browser.
- Metadata SEO, Open Graph, schema JSON-LD, sitemap, dan robots.
- Analitik Vercel dan Google Analytics yang disisipkan hanya pada produksi.

### 5.2 Tidak termasuk atau tidak ditemukan sebagai fitur aktif

- Login, akun, dashboard klien, CMS/editor konten, atau pengelolaan proyek.
- Checkout, pembayaran, pemesanan online, atau kalkulator harga dinamis.
- API/backend formulir kontak atau newsletter.
- Penyimpanan prospek atau langganan newsletter yang persisten.
- Sistem CRM, tiket dukungan, live chat internal, atau pelacakan status proyek.
- Pencarian artikel, filter blog, atau komentar.
- Konfirmasi bahwa pesan WhatsApp telah diterima oleh webCipta.

### 5.3 Komponen tersedia tetapi belum tersambung ke homepage

Komponen `CTA` berisi formulir kontak yang membuka WhatsApp dengan isi pesan terformat, tetapi homepage saat ini tidak merender komponen tersebut. Akibatnya tautan `#kontak` dari hero, proses, dan beberapa CTA tidak memiliki target kontak di homepage. Jangan menganggap formulir tersebut sebagai alur aktif sebelum komponen dipasang dan diverifikasi.

## 6. Arsitektur Informasi dan Peta Situs

### 6.1 Rute publik

| Rute | Tujuan |
|---|---|
| `/` | Landing page utama |
| `/portfolio` | Semua proyek, filter, pagination |
| `/jasa-pembuatan-website` | Penawaran pembuatan website |
| `/jasa-pembuatan-toko-online` | Penawaran e-commerce |
| `/jasa-pembuatan-aplikasi-mobile` | Penawaran aplikasi Android/iOS |
| `/jasa-pembuatan-bot` | Penawaran bot dan otomasi |
| `/jasa-pembuatan-company-profile` | Penawaran company profile |
| `/jasa-landing-page` | Penawaran landing page |
| `/jasa-desain-ui-ux` | Penawaran desain UI/UX |
| `/lampung` | Halaman area layanan Lampung |
| `/bandar-lampung` | Halaman area layanan Bandar Lampung |
| `/jakarta` | Halaman area layanan Jakarta/Jabodetabek |
| `/blog` | Indeks artikel |
| `/blog/harga-jasa-pembuatan-website-2025` | Panduan harga website |
| `/blog/cara-memilih-jasa-pembuatan-website-terpercaya` | Panduan memilih vendor |
| `/blog/jasa-pembuatan-bot-telegram-whatsapp-untuk-bisnis` | Panduan bot bisnis |
| `/blog/website-company-profile-untuk-bisnis` | Edukasi company profile |
| `/blog/cara-meningkatkan-seo-website-indonesia` | Panduan SEO |
| `/robots.txt`, `/sitemap.xml` | Instruksi crawler dan indeks rute |

### 6.2 Urutan homepage saat ini

1. Navigasi tetap di bagian atas.
2. Hero dan CTA “Mulai Proyek”/“Lihat Karya”.
3. Pita marquee.
4. Komponen bernama `Services` yang saat ini menampilkan **galeri testimoni visual**.
5. Portfolio terpilih.
6. Proses kerja enam tahap.
7. FAQ.
8. Footer.
9. Tombol WhatsApp mengambang.

Komponen `Testimonials` terpisah tidak dirender di homepage. Namun komponen `Services` masih memuat gambar dan judul “Testimoni/Galeri Testimoni Klien”. Dengan demikian, penghapusan komponen Testimonials tidak menghapus galeri testimoni yang berada di `Services`.

## 7. Spesifikasi Fungsional

### 7.1 Navigasi dan header

- Menampilkan logo WebCipta dan tautan section Layanan, Portfolio, Proses, dan Kontak.
- Tombol “Konsultasi Gratis” membuka WhatsApp dengan pesan awal.
- Pada layar mobile, navigasi diganti tombol hamburger dan overlay layar penuh.
- Overlay menyediakan tautan section, CTA WhatsApp, email, dan nomor telepon; memilih tautan menutup overlay.
- Setelah scroll, header mengubah tampilan menjadi panel dengan latar blur; saat scroll turun jauh header dapat disembunyikan.
- Tautan aktif mengikuti posisi section yang terdeteksi.

**Kondisi/celah saat ini:** `Layanan` mengarah ke `#layanan`, sedangkan section `Services` saat ini memiliki id `testimoni`; `Kontak` mengarah ke `#kontak`, tetapi section CTA kontak tidak dirender di homepage. Kedua anchor perlu diselaraskan sebelum dianggap berfungsi.

### 7.2 Hero homepage

- Menyampaikan positioning jasa website, mobile app, dan UI/UX di Lampung dan Indonesia.
- Menampilkan headline visual “KAMI CIPTAKAN DIGITAL EXPERIENCE”.
- Headline semantik untuk mesin pencari menyebut jasa pembuatan website profesional Lampung dan Indonesia.
- Menampilkan statistik: jumlah proyek yang dihitung otomatis dari entri portfolio bergambar (66 saat ini), 50+ klien, 98% kepuasan, dan 3 tahun.
- Menampilkan CTA “Mulai Proyek” dan “Lihat Karya”.
- Memberikan animasi reveal, efek pointer/scroll, latar visual, indikator scroll, serta carousel logo klien.
- “Lihat Karya” menuju bagian portfolio homepage.
- CTA “Mulai Proyek” saat ini menuju anchor kontak yang tidak ada di halaman.

### 7.3 Pita marquee dan logo klien

- Menampilkan teks promosi bergerak dan strip logo klien berulang dalam dua arah.
- Carousel logo klien berjalan hanya ketika mendekati viewport; gambar memiliki pemuatan asynchronous.
- Pita logo bersifat dekoratif dan disembunyikan dari assistive technology sesuai markup saat ini.

### 7.4 Layanan

- Halaman layanan individual menjelaskan penawaran, manfaat/fitur, proses atau cakupan, CTA konsultasi, dan tautan silang ke layanan terkait.
- Setiap CTA layanan membuka WhatsApp dengan konteks jenis layanan pada pesan awal.
- Informasi layanan yang ada:
  - Website profesional: website bisnis dan web app; pemasaran menyebut harga mulai Rp3 juta.
  - Toko online: katalog, pembayaran digital, stok, laporan, dan integrasi pengiriman; mulai sekitar Rp15 juta.
  - Aplikasi mobile: cross-platform Android/iOS, integrasi API, notifikasi, publikasi store; mulai sekitar Rp20 juta.
  - Bot dan otomasi: bot Telegram/WhatsApp/Discord, scraping, dan otomasi bisnis; halaman pemasaran menyebut mulai sekitar Rp2 juta.
  - Company profile: situs representasi perusahaan dan halaman informasi bisnis; harga contoh umum Rp5–15 juta.
  - Landing page: halaman kampanye, CRO, tracking, dan kesiapan A/B test; mulai sekitar Rp3 juta.
  - UI/UX: riset, flow, wireframe, prototype, design system, testing, dan handoff; mulai sekitar Rp3 juta.
- Harga akhir diklaim diberikan dalam proposal setelah konsultasi; harga merupakan konten pemasaran, bukan transaksi yang dapat dilakukan di situs.

**Kondisi/celah saat ini:** homepage tidak menampilkan katalog layanan yang dapat dicapai melalui anchor `#layanan`. Komponen dengan nama `Services` justru menampilkan empat gambar testimoni dalam modal/lightbox.

### 7.5 Portfolio homepage

- Menampilkan enam proyek terpilih dalam grid dua kolom responsif.
- Setiap kartu dapat berisi gambar, tahun, klien, judul, metrik hasil, dan ringkasan.
- Jika tersedia, tombol gambar membuka proyek live di tab baru.
- CTA menuju `/portfolio`.

### 7.6 Portfolio penuh

- Header menyediakan kembali ke homepage dan CTA menuju kontak.
- Menampilkan headline, statistik proyek bergambar yang dihitung otomatis/50+ klien/3 tahun, filter kategori, jumlah hasil, dan kartu proyek.
- Kategori: Semua, Website, Mobile App, UI/UX Design, dan Aplikasi Desktop.
- Menampilkan maksimum 15 proyek per halaman; pagination mengubah halaman dan menggulir ke atas.
- Memilih filter mengembalikan pagination ke halaman pertama.
- Proyek dapat menampilkan kategori, klien, tahun, deskripsi, metrik, teknologi, gambar, dan URL live (tergantung data proyek).
- Data portfolio bersifat statis di `lib/portfolio-data.ts`.

### 7.7 Proses kerja

Enam tahap proses ditampilkan sebagai daftar interaktif dan panel detail. Pengguna dapat memilih tahap atau maju melalui tombol “Berikutnya”.

1. Discovery & Analisis — estimasi 1–2 minggu.
2. Strategi & Perencanaan — estimasi 1 minggu.
3. UI/UX Design — estimasi 2–3 minggu.
4. Development — estimasi 4–8 minggu.
5. Testing & QA — estimasi 1–2 minggu.
6. Launch & Dukungan — berkelanjutan.

Durasi yang ditampilkan adalah klaim pemasaran dan perlu disesuaikan dengan ruang lingkup proyek aktual.

### 7.8 FAQ

- Menampilkan 12 pertanyaan umum.
- Item pertama terbuka pada pemuatan awal.
- Menekan pertanyaan membuka/menutup jawaban; hanya satu jawaban terbuka pada satu waktu.
- Informasi meliputi harga, wilayah layanan, timeline, teknologi, SEO, maintenance, perbedaan agensi/freelancer, toko online, company profile, revisi, cara memulai proyek, dan aplikasi mobile.
- Konten FAQ dikelola statis di `lib/faq-data.ts`.
- Markup kontrol menyatakan `aria-expanded`.

### 7.9 Kontak dan konversi

- Tombol WhatsApp mengambang tersedia pada homepage dan membuka chat dengan pesan awal.
- Header, halaman layanan, halaman lokasi, artikel, dan portfolio menyediakan CTA WhatsApp dengan teks kontekstual atau generik.
- Email yang ditampilkan: `hello@webcipta.com`.
- Nomor yang ditampilkan: `0853-6619-5381` / `+6285366195381`.
- Lokasi yang ditampilkan: Jatimulyo, Kecamatan Jati Agung, Lampung Selatan, Lampung.
- Komponen CTA yang tersedia meminta nama, email, perusahaan (opsional), anggaran (opsional), dan deskripsi proyek. Pengiriman membuka WhatsApp dengan rincian tersebut; tidak mengirim ke backend. Komponen ini saat ini tidak terpasang di homepage.

### 7.10 Blog

- Halaman `/blog` menampilkan pengantar, kategori editorial, daftar lima artikel, tanggal, estimasi waktu baca, excerpt, dan tautan baca.
- Kategori: Panduan, Tips, Teknologi, Bisnis, dan SEO.
- Artikel bersifat statis dan halaman artikel menyediakan konten edukasi serta CTA konsultasi.
- Tidak ada fitur pencarian, filter kategori, komentar, atau CMS yang ditemukan.
- Tanggal dan tema artikel saat ini terutama merujuk tahun 2025; jadwal pembaruan konten perlu dikelola.

### 7.11 Footer dan newsletter

- Menampilkan identitas brand, ringkasan perusahaan, email, telepon, alamat, tautan layanan/perusahaan, teknologi, Facebook, tombol kembali ke atas, dan tahun hak cipta.
- Form newsletter meminta email dan memvalidasi format dasar browser.
- Setelah submit, UI langsung menampilkan “Berhasil berlangganan!”.
- Tidak terlihat integrasi API, pengiriman email, atau penyimpanan alamat. Status langganan hanya state lokal pada browser dan tidak boleh diperlakukan sebagai pendaftaran persisten.

### 7.12 Halaman lokasi

- Halaman Lampung, Bandar Lampung, dan Jakarta menargetkan pencarian layanan berdasarkan lokasi.
- Menguraikan layanan, manfaat/area yang dilayani, dan CTA konsultasi.
- Teks CTA pada halaman lokasi dapat menyertakan konteks wilayah pada pesan WhatsApp.
- Menyajikan klaim konsultasi/proposal serta harga sesuai halaman masing-masing; konten lokasi perlu konsisten dan tidak berulang tanpa nilai unik.

## 8. Alur Pengguna Utama

### Alur A — Calon klien dari homepage

1. Pengunjung membuka homepage.
2. Membaca positioning dan statistik di hero.
3. Melihat contoh karya, proses, dan FAQ.
4. Memilih “Konsultasi Gratis” atau tombol WhatsApp mengambang.
5. WhatsApp terbuka dengan pesan awal.
6. Diskusi, proposal, dan tindak lanjut terjadi di luar situs.

**Catatan aktual:** CTA hero “Mulai Proyek” menuju `#kontak`; anchor tidak terwujud karena komponen CTA belum dirender. Jalur yang dapat dipastikan aktif adalah tombol WhatsApp/nav CTA.

### Alur B — Calon klien dari halaman layanan

1. Pengunjung masuk dari pencarian atau tautan internal ke halaman layanan.
2. Membandingkan manfaat, cakupan, dan kisaran harga yang ditampilkan.
3. Memilih CTA.
4. WhatsApp terbuka dengan pesan yang menyebut jenis layanan.

### Alur C — Menilai portfolio

1. Pengunjung membuka `/portfolio` dari homepage atau footer.
2. Memilih kategori.
3. Melihat hasil dan berpindah halaman jika tersedia.
4. Membuka situs proyek live (jika ada) atau kembali ke konsultasi.

### Alur D — Pembaca artikel menjadi prospek

1. Pengunjung menemukan artikel melalui pencarian atau `/blog`.
2. Membaca informasi sesuai topik.
3. Mengikuti tautan layanan atau CTA konsultasi.
4. Percakapan berlanjut di WhatsApp.

## 9. Konten, Brand, dan Desain

- Nama: webCipta / webCipta Digital Agency.
- Gaya visual: gelap/kontras tinggi, aksen cyan-hijau, gradient, glow, blur, tekstur grain, dan tipografi display tebal.
- Logo utama: aset PNG `public/Logo WebCipta Agensi Digital.png`; digunakan secara konsisten pada navbar utama, footer, portfolio, halaman layanan, halaman lokasi, dan blog melalui komponen `BrandLogo`. Logo mempertahankan rasio gambar.
- Aset ikon/brand metadata menggunakan PNG logo; Open Graph menggunakan `og-image.jpg`.
- Tipografi menggunakan Geist dan Geist Mono dari `next/font`.
- Desain responsif memakai breakpoint mobile, tablet, dan desktop; menu navigasi mobile berupa overlay.
- Interaksi animasi meliputi reveal saat masuk viewport, marquee, counter, transisi hover, parallax, dan scroll progress.
- Konten utama menggunakan Bahasa Indonesia dengan istilah teknis berbahasa Inggris.

## 10. SEO dan Distribusi

- Metadata global menetapkan title/description, kata kunci, metadataBase, canonical pada halaman tertentu, Open Graph, Twitter card, icon, dan verifikasi Google.
- Schema JSON-LD global menjelaskan LocalBusiness/ProfessionalService, Organization, WebSite, Offer, dan breadcrumb.
- Halaman blog dan portfolio menambahkan metadata/schema spesifik.
- Sitemap berisi homepage, layanan, lokasi, blog, dan artikel; `robots.txt` mengizinkan crawling dan merujuk sitemap.
- Analitik Vercel dan Google Analytics (`G-MHM34E8Q8V`) hanya diinisialisasi pada production.
- Situs menargetkan pencarian layanan, lokasi, dan kata kunci informasi. Metadata dan klaim bisnis perlu dijaga konsisten dengan konten yang benar-benar tampil.

## 11. Persyaratan Nonfungsional

### Responsivitas

- Konten dan kontrol harus dapat digunakan pada ponsel, tablet, serta desktop.
- Tidak boleh ada overflow horizontal pada ukuran layar umum.
- CTA, filter, pagination, menu, dan FAQ harus tetap dapat dijangkau di layar sentuh.

### Performa

- Gunakan optimasi gambar Next.js untuk gambar yang dikelola melalui `next/image`.
- Gambar non-kritis sebaiknya lazy-load; gambar prioritas awal dapat diprioritaskan.
- Animasi marquee harus berhenti/ditunda saat tidak terlihat bila memungkinkan, seperti carousel logo klien saat ini.
- Jaga ukuran aset dan hindari memuat gambar besar yang tidak diperlukan di atas fold.

### Aksesibilitas

- Gunakan heading semantik, tautan dan tombol sesuai fungsi, alt yang deskriptif untuk gambar informatif, serta label untuk kontrol.
- Kontrol menu, FAQ, lightbox, dan filter harus dapat digunakan melalui keyboard dan memiliki status yang dapat dibaca assistive technology.
- Hormati preferensi reduced motion untuk animasi yang tidak esensial.
- Pastikan kontras warna teks/CTA memadai di tema gelap dan terang.

### Keamanan dan privasi

- Link eksternal yang dibuka pada tab baru harus memakai kebijakan rel yang aman.
- Hindari memasukkan data formulir sensitif ke URL/analitik.
- Jelaskan penggunaan analitik dan data kontak sesuai kebijakan privasi yang berlaku.
- Jangan menampilkan pesan sukses seolah data tersimpan jika proses hanya membuka aplikasi eksternal.

### Keandalan dan pemeliharaan

- Semua rute yang tercantum di sitemap harus dapat dimuat dan memiliki metadata sesuai kontennya.
- Data layanan, portfolio, FAQ, dan artikel perlu diperbarui tanpa klaim harga/statistik yang kedaluwarsa.
- Integrasi eksternal yang gagal harus memiliki perilaku yang tidak menyesatkan pengunjung.

## 12. Model Data/Konten Saat Ini

Tidak ditemukan database aplikasi untuk situs publik. Sumber konten utama:

- `lib/portfolio-data.ts`: proyek dan kategori portfolio.
- `lib/faq-data.ts`: FAQ homepage.
- Array konten lokal dalam halaman layanan, lokasi, dan blog.
- Aset gambar statis di `public/`.
- Metadata/schema dalam file route dan `app/layout.tsx`.
- State interaksi lokal React untuk menu, FAQ, filter, pagination, formulir, dan newsletter.

Tidak ada autentikasi atau penyimpanan konten pengunjung selain pemrosesan state sementara di browser.

## 13. Persyaratan Penerimaan

### Situs dan navigasi

- Semua rute publik merespons tanpa error dan metadata utamanya sesuai halaman.
- Logo tampil dengan rasio yang benar pada navbar dan footer desktop/mobile.
- Menu mobile dapat dibuka, ditutup dengan tombol, backdrop, atau pemilihan link; scroll halaman terkunci ketika overlay terbuka.
- Semua item navigasi mengarah ke target yang ada atau rute valid.

### Konversi

- Setiap CTA konsultasi mengarah ke nomor WhatsApp yang benar.
- Pesan awal CTA layanan/lokasi menyebut konteks yang tepat.
- Bila formulir kontak ditampilkan, field wajib tervalidasi dan pengunjung diberi tahu bahwa submit membuka WhatsApp, bukan menyimpan data pada situs.
- Jangan menampilkan konfirmasi pengiriman sukses sebelum tindakan eksternal benar-benar dapat dilakukan.

### Portfolio

- Filter hanya menampilkan kategori yang dipilih dan jumlah proyek sesuai hasil.
- Mengganti filter kembali ke halaman pertama.
- Pagination menampilkan maksimal 15 item per halaman tanpa halaman kosong palsu.
- Tautan live hanya ditampilkan untuk proyek yang memiliki URL.

### FAQ dan blog

- FAQ dapat dibuka/tutup dengan tombol dan status aksesibilitas ikut berubah.
- Semua kartu artikel mengarah ke slug yang benar.
- CTA artikel dapat membawa pembaca ke jalur konsultasi yang aktif.

### Newsletter

- Sampai ada integrasi penyimpanan/email, UI harus secara eksplisit menjelaskan bahwa belum ada pendaftaran persisten; atau fitur dinonaktifkan/diganti dengan CTA alternatif.

## 14. Celah Implementasi dan Risiko yang Terlihat

Daftar ini merekam ketidaksesuaian yang ditemukan saat menyusun PRD, bukan menyatakan semua sudah diperbaiki:

1. **Anchor layanan tidak cocok:** nav menautkan `#layanan`, tetapi tidak ditemukan elemen target tersebut di homepage.
2. **Anchor kontak tidak cocok:** beberapa CTA menautkan `#kontak`, tetapi homepage tidak merender komponen `CTA` yang memiliki id tersebut.
3. **Komponen layanan berisi galeri testimoni:** komponen `Services` ber-id `testimoni`, judulnya “Galeri Testimoni Klien”, dan menampilkan gambar testimoni. Nama/posisi komponen tidak sesuai dengan navigasi Layanan.
4. **Komponen testimonial terpisah tidak digunakan:** homepage tidak merender `Testimonials`, tetapi galeri testimoni lain tetap tampil melalui `Services`.
5. **Newsletter belum terhubung:** submit menampilkan status berhasil lokal tanpa endpoint, integrasi mailing list, atau penyimpanan.
6. **Klaim operasional/marketing:** jumlah portfolio bergambar dihitung dari data proyek (66 saat ini); angka 50+ klien, 98% kepuasan, durasi, harga awal, jaminan, dan monitoring tetap perlu divalidasi pemilik agar tidak menyesatkan.
7. **Tanggal konten lama:** beberapa artikel dan copyright menggunakan tahun 2025; perbarui secara editorial dan pastikan URL lama tetap kompatibel.
8. **Logo lintas halaman (sudah diperbaiki):** seluruh header rute utama, portfolio, layanan, lokasi, dan blog kini menggunakan aset PNG melalui komponen `BrandLogo`; tampilan responsif tetap perlu diperiksa secara visual pada perangkat target.
9. **Potensi perbedaan fakta lintas halaman:** harga, teknologi yang disebut, dan cakupan layanan dapat berbeda antar FAQ, halaman layanan, blog, serta schema.

### Prioritas tindak lanjut yang disarankan

- **P0 — Konversi:** pulihkan target kontak aktif untuk semua CTA atau ubah tautan ke WhatsApp langsung.
- **P0 — Navigasi:** tentukan apakah section homepage adalah katalog layanan atau galeri testimoni; selaraskan label, id, urutan, dan isi.
- **P1 — Kepercayaan:** verifikasi statistik, harga, timeline, jaminan, serta klaim dukungan sebelum dipublikasikan.
- **P1 — Newsletter:** integrasikan dengan layanan mailing list atau ubah copy agar tidak mengklaim pendaftaran persisten.
- **P2 — Konsistensi:** samakan logo, metadata, kontak, teknologi, tahun, dan schema pada semua route.
- **P2 — Kualitas:** uji mobile/accessibility/performance dan pastikan animasi menghormati reduced-motion.

## 15. Batasan dan Asumsi

- Dokumen ini mendeskripsikan kode dan konten yang ditemukan pada saat penulisan, bukan jaminan bahwa seluruh klaim bisnis telah diverifikasi.
- Harga dalam PRD adalah kisaran yang tertulis pada materi situs dan dapat berubah.
- Konsultasi dan tindak lanjut bisnis berlangsung melalui WhatsApp/email di luar aplikasi.
- Tidak ditemukan CMS/backend yang dapat mengubah konten dari UI.
- Kinerja konversi belum dapat dinilai tanpa data analitik dan definisi KPI bisnis.

## 16. Referensi Implementasi

- Homepage: `app/page.tsx`
- Global shell, metadata, schema: `app/layout.tsx`
- Navigasi: `components/navbar.tsx`
- Logo bersama: `components/brand-logo.tsx`
- Hero: `components/hero.tsx`
- Galeri yang saat ini bernama Services: `components/services.tsx`
- Portfolio homepage dan data: `components/portfolio.tsx`, `lib/portfolio-data.ts`
- Portfolio penuh: `app/portfolio/page.tsx`, `app/portfolio/portfolio-client.tsx`
- Proses dan FAQ: `components/process.tsx`, `components/faq.tsx`, `lib/faq-data.ts`
- CTA kontak (tersedia tetapi tidak dirender homepage): `components/cta.tsx`
- Tombol WhatsApp: `components/whatsapp-float.tsx`
- Footer: `components/footer.tsx`
- Blog: `app/blog/page.tsx` dan lima route artikel di bawah `app/blog/`
- SEO crawler: `app/sitemap.ts`, `app/robots.ts`
- Identitas visual: `app/globals.css`, aset di `public/`
