export const BIDANG_LIST = [
    { label: 'Teknologi Informasi', color: '#FFE07C' },
    { label: 'Kesehatan', color: '#86efac' },
    { label: 'Manufaktur', color: '#93c5fd' },
];

export const LEARN_ITEMS = [
    { title: 'Etika & Komunikasi Kerja', desc: 'Cara berkomunikasi profesional, etiket meeting, dan handling konflik di tempat kerja', icon: 'MessageSquare' },
    { title: 'Standar Operasional Industri', desc: 'SOP, dokumentasi kerja, dan standar kualitas yang berlaku di masing-masing bidang', icon: 'ClipboardList' },
    { title: 'K3 & Keselamatan Kerja', desc: 'Prosedur keselamatan, pengenalan risiko, dan tanggung jawab K3 di lingkungan kerja nyata', icon: 'ShieldCheck' },
    { title: 'Literasi Digital Profesional', desc: 'Etika digital, keamanan data, tools kolaborasi, dan jejak digital di dunia kerja', icon: 'Monitor' },
];

export const MODULES = {
    'Teknologi Informasi': [
        {
            id: 1, category: 'Etika Kerja', categoryColor: '#1F3A6F', title: 'Komunikasi Profesional di Tempat Kerja',
            desc: 'Cara menyampaikan pendapat, meminta bantuan, dan merespons kritik secara profesional.',
            duration: '1 Bulan', kuis: 5, status: 'Belum',
            lessons: [
                { id: 1, title: 'Mengapa komunikasi kerja berbeda?', type: 'Materi teks', duration: 8, done: true,
                  content: [
                    'Di tempat kerja, komunikasi bukan sekadar menyampaikan informasi — tapi juga soal bagaimana kamu dipersepsikan oleh rekan kerja, atasan, dan klien.',
                    { type: 'highlight', label: 'Poin Kunci', text: 'Nada bicara, pilihan kata, dan waktu yang tepat sangat menentukan apakah pesanmu diterima dengan baik atau justru menimbulkan kesalahpahaman.' },
                    'Komunikasi kerja berbeda dari komunikasi sehari-hari karena melibatkan hierarki, ekspektasi profesional, dan konsekuensi nyata terhadap pekerjaan.',
                    { type: 'tip', text: 'Memahami perbedaan ini adalah langkah pertama menuju profesionalisme. Mulai perhatikan bagaimana rekan kerja senior berkomunikasi!' },
                  ] },
                { id: 2, title: 'Cara berbicara dengan atasan', type: 'Materi teks + contoh dialog', duration: 10, done: true,
                  content: [
                    'Berbicara dengan atasan membutuhkan keseimbangan antara ketegasan dan rasa hormat. Sampaikan pendapat dengan data atau alasan yang jelas, hindari nada defensif, dan pilih waktu yang tepat.',
                    { type: 'dialog', text: ['❌ "Saya tidak setuju dengan keputusan ini."', '✅ "Boleh saya berbagi perspektif lain? Saya melihat ada beberapa hal yang mungkin perlu kita pertimbangkan..."'] },
                    { type: 'steps', label: 'Pola Menyampaikan Masalah', items: ['Jelaskan situasi secara objektif', 'Sampaikan dampak yang terjadi', 'Usulkan solusi yang konkret'] },
                    { type: 'tip', text: 'Atasan menghargai karyawan yang datang dengan solusi, bukan hanya masalah. Persiapkan minimal 1-2 opsi solusi sebelum meeting!' },
                  ] },
                { id: 3, title: 'Merespon kritik dan feedback', type: 'Materi teks + kuis skenario', duration: 12, done: false, current: true,
                  content: [
                    'Menerima kritik adalah keterampilan yang bisa dilatih. Berikut langkah-langkahnya:',
                    { type: 'steps', items: ['Dengarkan sampai selesai tanpa memotong', 'Akui poin yang valid', 'Tanyakan klarifikasi jika perlu', 'Ucapkan terima kasih dan komitmen perbaikan'] },
                    { type: 'dialog', text: ['❌ "Tapi saya sudah berusaha keras..."', '✅ "Terima kasih feedbacknya. Saya akan perbaiki bagian X dan Y. Boleh saya follow up minggu depan?"'] },
                    { type: 'highlight', label: 'Ingat Ini', text: 'Feedback bukan serangan pribadi. Pisahkan antara kritik terhadap pekerjaan dan kritik terhadap dirimu sebagai individu.' },
                    { type: 'tip', text: 'Orang yang bisa menerima feedback dengan baik biasanya berkembang lebih cepat dalam karier. Jadikan setiap kritik sebagai peluang belajar!' },
                  ] },
                { id: 4, title: 'Kuis akhir modul', type: '5 soal skenario', duration: 7, done: false,
                  content: [
                    'Uji pemahamanmu tentang komunikasi profesional melalui 5 skenario nyata di tempat kerja.',
                    { type: 'quiz', questions: [
                      { question: 'Atasanmu memberikan kritik di depan tim tentang presentasimu. Respons terbaik adalah:', options: ['"Saya sudah berusaha maksimal, mungkin tim yang tidak paham"', '"Terima kasih feedbacknya. Boleh kita diskusi lebih detail setelah meeting?"', 'Diam saja dan terlihat kesal', 'Langsung membela diri dengan data'], correct: 1, explanation: 'Mengakui feedback dan meminta diskusi lebih lanjut menunjukkan profesionalisme dan keinginan untuk berkembang.' },
                      { question: 'Kamu tidak setuju dengan keputusan atasan. Cara menyampaikannya:', options: ['"Keputusan ini salah dan akan merugikan tim"', '"Boleh saya berbagi perspektif lain? Ada beberapa risiko yang mungkin perlu kita pertimbangkan"', 'Tidak usah bilang apa-apa, ikuti saja', 'Komplain ke rekan kerja lain'], correct: 1, explanation: 'Menyampaikan perspektif alternatif dengan sopan membuka ruang dialog tanpa terkesan konfrontatif.' },
                      { question: 'Rekan kerja meminta bantuanmu saat kamu sedang deadline. Respons yang tepat:', options: ['"Maaf, saya sibuk"', '"Saya sedang deadline sampai jam 3 sore. Kalau urgent, bisa kita diskusi 15 menit sekarang, atau kita jadwalkan jam 4?"', 'Langsung bantu meski pekerjaanmu terbengkalai', 'Abaikan permintaannya'], correct: 1, explanation: 'Memberikan alternatif waktu menunjukkan kamu menghargai permintaan mereka sambil tetap menjaga prioritas pekerjaanmu.' },
                      { question: 'Kamu membuat kesalahan yang berdampak ke tim. Yang harus dilakukan:', options: ['Sembunyikan kesalahan agar tidak ketahuan', 'Salahkan sistem atau orang lain', '"Saya yang bertanggung jawab atas kesalahan ini. Saya sudah siapkan langkah perbaikan X, Y, Z"', 'Tunggu sampai ada yang menyadari'], correct: 2, explanation: 'Mengakui kesalahan dan datang dengan solusi menunjukkan integritas dan tanggung jawab profesional.' },
                      { question: 'Saat meeting, idemu ditolak mentah-mentah. Sikap yang profesional:', options: ['Bersikeras sampai diterima', 'Tersinggung dan tidak mau berkontribusi lagi', '"Baik, saya paham. Boleh tahu alasan utamanya agar saya bisa belajar untuk proposal berikutnya?"', 'Langsung keluar dari meeting'], correct: 2, explanation: 'Meminta feedback konstruktif menunjukkan kamu terbuka untuk belajar dan berkembang, bukan sekadar ingin menang.' },
                    ] },
                  ] },
            ],
        },
        {
            id: 2, category: 'Standar Industri', categoryColor: '#FFE07C', title: 'SOP & Dokumentasi Kerja',
            desc: 'Membaca, mengikuti, dan membuat SOP sederhana sesuai standar industri.',
            duration: '1 Bulan', kuis: 7, status: 'In progress',
            lessons: [
                { id: 1, title: 'Apa itu SOP?', type: 'Materi teks', duration: 6, done: true,
                  content: [
                    'SOP (Standard Operating Procedure) adalah dokumen tertulis yang menjelaskan langkah-langkah baku untuk menyelesaikan suatu pekerjaan.',
                    { type: 'highlight', label: 'Fungsi SOP', text: 'SOP memastikan setiap orang melakukan pekerjaan dengan cara yang sama, konsisten, dan aman. Tanpa SOP, kualitas bergantung pada individu — dengan SOP, kualitas menjadi standar organisasi.' },
                    { type: 'steps', label: 'Manfaat SOP', items: ['Alat pelatihan karyawan baru', 'Referensi saat terjadi masalah', 'Bukti kepatuhan saat audit', 'Menjaga konsistensi kualitas'] },
                  ] },
                { id: 2, title: 'Membaca SOP industri', type: 'Materi teks + contoh', duration: 9, done: true,
                  content: [
                    'SOP industri biasanya terdiri dari: tujuan, ruang lingkup, definisi, prosedur langkah demi langkah, dan catatan keselamatan.',
                    { type: 'warning', text: 'Saat membaca SOP, fokus pada kata kunci seperti "WAJIB", "DILARANG", atau "PERHATIAN". Kata-kata ini menandai titik kritis yang tidak boleh diabaikan!' },
                    { type: 'example', label: 'Contoh SOP: Menerima Tamu', text: ['1. Menyapa tamu dengan ramah di resepsionis', '2. Memverifikasi identitas dan tujuan kunjungan', '3. Menghubungi pihak yang dituju untuk konfirmasi', '4. Memberikan visitor badge', '5. Mengantar tamu ke ruang tujuan'] },
                  ] },
                { id: 3, title: 'Membuat SOP sederhana', type: 'Latihan praktik', duration: 15, done: true,
                  content: [
                    'Untuk membuat SOP yang baik, ikuti langkah-langkah berikut:',
                    { type: 'steps', label: 'Cara Membuat SOP', items: ['Tentukan proses yang ingin didokumentasikan', 'Pecah menjadi langkah-langkah kecil yang jelas', 'Gunakan kalimat aktif dan singkat', 'Tambahkan penanggung jawab setiap langkah', 'Uji SOP dengan orang lain'] },
                    { type: 'warning', text: 'Hindari bahasa yang ambigu seperti "segera" atau "secukupnya". Gunakan ukuran yang spesifik: "dalam 5 menit", "sebanyak 2 lembar".' },
                    { type: 'tip', text: 'Jika orang lain bisa mengikuti SOP-mu tanpa bertanya, berarti SOP-mu sudah baik!' },
                  ] },
                { id: 4, title: 'Dokumentasi kerja harian', type: 'Materi teks', duration: 8, done: false,
                  content: [
                    'Dokumentasi kerja harian adalah catatan aktivitas, keputusan, dan hasil kerja yang dibuat setiap hari. Ini penting untuk akuntabilitas, evaluasi performa, dan referensi di masa depan.',
                    { type: 'example', label: 'Format Dokumentasi Sederhana', text: ['Tanggal: 15 Januari 2024', 'Tugas: Membuat laporan penjualan Q4', 'Hasil: Draft laporan 80% selesai', 'Kendala: Data dari cabang Surabaya belum masuk', 'Tindak lanjut: Follow up ke cabang besok pagi'] },
                    { type: 'tip', text: 'Biasakan mendokumentasikan pekerjaan meski terasa sepele — detail kecil sering menjadi krusial saat audit, evaluasi kinerja, atau ketika ada pergantian personel.' },
                  ] },
                { id: 5, title: 'Kuis akhir modul', type: '7 soal skenario', duration: 10, done: false,
                  content: [
                    'Uji pemahamanmu tentang SOP dan dokumentasi kerja melalui 7 skenario industri nyata.',
                    { type: 'quiz', questions: [
                      { question: 'Dalam SOP, kata "WAJIB" menandakan:', options: ['Saran yang bisa diabaikan', 'Langkah kritis yang harus dilakukan', 'Opsional tergantung situasi', 'Hanya untuk karyawan senior'], correct: 1, explanation: 'Kata "WAJIB" dalam SOP menandakan langkah kritis yang tidak boleh dilewati karena berkaitan dengan keselamatan atau kualitas.' },
                      { question: 'Kamu menemukan langkah dalam SOP yang sudah tidak relevan. Yang harus dilakukan:', options: ['Abaikan langkah tersebut', 'Ubah SOP sendiri tanpa memberitahu siapa-siapa', 'Laporkan ke supervisor dan usulkan revisi', 'Ikuti terus meski tidak masuk akal'], correct: 2, explanation: 'SOP harus diperbarui melalui prosedur resmi. Melaporkan dan mengusulkan revisi adalah cara yang benar.' },
                      { question: 'Dokumentasi kerja harian sebaiknya dibuat:', options: ['Seminggu sekali saat ingat', 'Setiap hari setelah selesai kerja', 'Hanya saat ada masalah', 'Tidak perlu, cukup diingat saja'], correct: 1, explanation: 'Dokumentasi harian paling akurat jika dibuat setiap hari saat detail masih segar di ingatan.' },
                      { question: 'Format dokumentasi kerja yang baik harus mencakup:', options: ['Hanya hasil akhir', 'Tanggal, tugas, hasil, dan kendala', 'Cerita panjang tentang hari kerja', 'Hanya masalah yang terjadi'], correct: 1, explanation: 'Dokumentasi yang lengkap mencakup tanggal, tugas yang dikerjakan, hasil, dan kendala untuk keperluan evaluasi dan traceability.' },
                      { question: 'SOP berfungsi sebagai:', options: ['Aturan yang membatasi kreativitas', 'Standar untuk memastikan konsistensi kualitas', 'Dokumen yang hanya dibaca saat audit', 'Formalitas perusahaan'], correct: 1, explanation: 'SOP memastikan setiap orang melakukan pekerjaan dengan cara yang sama dan konsisten, menjaga kualitas tetap standar.' },
                    ] },
                  ] },
            ],
        },
        {
            id: 3, category: 'Kemampuan berpikir kritis', categoryColor: '#FFE07C', title: 'Riset & Analisis Data',
            desc: 'Merujuk kepada keterampilan analisis fakta sebelum mengambil keputusan, terutama jika terjadi konflik.',
            duration: '1 Bulan', kuis: 7, status: 'In progress',
            lessons: [
                { id: 1, title: 'Dasar berpikir kritis', type: 'Materi teks', duration: 8, done: true,
                  content: [
                    'Berpikir kritis adalah kemampuan menganalisis informasi secara objektif sebelum mengambil keputusan. Ini bukan berarti selalu skeptis, tapi memastikan keputusanmu didasari fakta, bukan asumsi.',
                    { type: 'steps', label: 'Langkah Berpikir Kritis', items: ['Identifikasi masalah dengan jelas', 'Kumpulkan data dan informasi relevan', 'Evaluasi kredibilitas sumber', 'Pertimbangkan berbagai alternatif solusi', 'Ambil keputusan berdasarkan analisis'] },
                    { type: 'highlight', label: 'Manfaat di Tempat Kerja', text: 'Berpikir kritis membantu kamu menghindari keputusan impulsif, memahami akar masalah, dan mengusulkan solusi yang lebih efektif.' },
                  ] },
                { id: 2, title: 'Analisis fakta vs opini', type: 'Materi teks + latihan', duration: 10, done: false,
                  content: [
                    'Membedakan fakta dan opini adalah keterampilan fundamental dalam berpikir kritis. Fakta dapat diverifikasi, sementara opini adalah interpretasi subjektif.',
                    { type: 'example', label: 'Contoh Fakta vs Opini', text: ['Fakta: "Penjualan turun 20% bulan ini" (dapat diverifikasi dari data)', 'Opini: "Produk kita kurang menarik" (interpretasi subjektif)'] },
                    { type: 'warning', text: 'Di tempat kerja, mencampurkan fakta dan opini tanpa sadar sering menyebabkan keputusan yang buruk dan perdebatan yang tidak produktif.' },
                    { type: 'tip', text: 'Latihan: baca laporan kerja atau berita industri, lalu tandai mana yang fakta dan mana yang opini. Lakukan ini secara rutin untuk meningkatkan ketajaman analisis!' },
                  ] },
                { id: 3, title: 'Kuis akhir modul', type: '7 soal', duration: 10, done: false,
                  content: [
                    'Uji kemampuan berpikir kritismu melalui 7 soal analisis kasus.',
                    { type: 'quiz', questions: [
                      { question: 'Tim marketing melaporkan: "Kompetitor kita lebih unggul." Respons berpikir kritis yang tepat:', options: ['Langsung setuju dan ubah strategi', '"Bisa dijelaskan data spesifiknya? Unggul di aspek apa?"', 'Abaikan karena itu hanya opini', 'Salahkan tim marketing'], correct: 1, explanation: 'Berpikir kritis berarti meminta data spesifik dan klarifikasi sebelum mengambil keputusan.' },
                      { question: 'Manakah yang merupakan FAKTA?', options: ['"Aplikasi ini sulit digunakan"', '"User mengeluh tentang loading yang lama"', '"Loading aplikasi rata-rata 8 detik"', '"Kita harus redesign UI"'], correct: 2, explanation: 'Fakta adalah pernyataan yang dapat diverifikasi dengan data atau pengukuran objektif.' },
                      { question: 'Saat menghadapi konflik pendapat dalam tim, pendekatan berpikir kritis adalah:', options: ['Ikuti pendapat mayoritas', 'Ikuti pendapat atasan', 'Evaluasi setiap argumen berdasarkan data dan logika', 'Hindari konflik dengan tidak memilih'], correct: 2, explanation: 'Berpikir kritis mengharuskan evaluasi objektif terhadap semua argumen, bukan sekadar mengikuti otoritas atau mayoritas.' },
                      { question: 'Kamu membaca artikel yang mendukung keputusanmu. Sikap berpikir kritis:', options: ['Langsung gunakan sebagai justifikasi', 'Cari juga artikel yang menentang untuk perspektif seimbang', 'Abaikan artikel lain agar tidak bingung', 'Share ke tim tanpa verifikasi'], correct: 1, explanation: 'Berpikir kritis berarti mencari berbagai perspektif, termasuk yang bertentangan dengan pandanganmu, untuk mendapat gambaran lengkap.' },
                      { question: 'Indikator bahwa seseorang berpikir kritis adalah:', options: ['Selalu skeptis terhadap semua informasi', 'Cepat mengambil keputusan tanpa ragu', 'Bertanya "Apa buktinya?" dan "Apa alternatif lain?"', 'Tidak pernah mengubah pendapat'], correct: 2, explanation: 'Berpikir kritis ditandai dengan kebiasaan mempertanyakan bukti dan mempertimbangkan alternatif, bukan skeptisisme berlebihan atau kekakuan.' },
                    ] },
                  ] },
            ],
        },
        {
            id: 4, category: 'Manajemen Waktu', categoryColor: '#1DDA00', title: 'Skala Prioritas & Produktivitas',
            desc: 'Manajemen waktu dalam menyelesaikan tugas berdasarkan skala prioritas serta produktivitas.',
            duration: '1 Bulan', kuis: 5, status: 'Selesai',
            lessons: [
                { id: 1, title: 'Prinsip manajemen waktu', type: 'Materi teks', duration: 7, done: true,
                  content: [
                    'Manajemen waktu bukan soal bekerja lebih keras, tapi bekerja lebih cerdas dengan mengalokasikan energi pada hal yang benar-benar penting.',
                    { type: 'steps', label: 'Prinsip Utama', items: ['Rencanakan hari sebelumnya', 'Kelompokkan tugas serupa (batching)', 'Tetapkan batas waktu untuk setiap tugas', 'Lindungi waktu fokus dari gangguan', 'Review dan evaluasi di akhir hari'] },
                    { type: 'warning', text: 'Notifikasi, obrolan tidak penting, dan multitasking adalah musuh produktivitas!' },
                    { type: 'highlight', label: 'Ingat', text: 'Orang yang produktif bukan yang paling sibuk, tapi yang paling tahu cara mengalokasikan energi mereka pada hal yang benar-benar penting.' },
                  ] },
                { id: 2, title: 'Teknik prioritas Eisenhower', type: 'Materi teks + latihan', duration: 10, done: true,
                  content: [
                    'Matriks Eisenhower membagi tugas menjadi 4 kuadran berdasarkan tingkat kepentingan dan urgensi:',
                    { type: 'matrix', label: 'Matriks Eisenhower', items: [
                      { quadrant: 'Kuadran 1: Penting & Mendesak', action: 'Kerjakan Sekarang', desc: 'Krisis, deadline mendesak', color: 'bg-red-50 border-red-200', labelColor: '#dc2626' },
                      { quadrant: 'Kuadran 2: Penting & Tidak Mendesak', action: 'Jadwalkan', desc: 'Perencanaan, pengembangan diri', color: 'bg-green-50 border-green-200', labelColor: '#16a34a' },
                      { quadrant: 'Kuadran 3: Tidak Penting & Mendesak', action: 'Delegasikan', desc: 'Gangguan, interupsi', color: 'bg-yellow-50 border-yellow-200', labelColor: '#ca8a04' },
                      { quadrant: 'Kuadran 4: Tidak Penting & Tidak Mendesak', action: 'Eliminasi', desc: 'Pemborosan waktu', color: 'bg-gray-50 border-gray-200', labelColor: '#6b7280' },
                    ] },
                    { type: 'tip', text: 'Kebanyakan orang terjebak di kuadran 1 dan 3 — padahal kuadran 2 (perencanaan, pengembangan diri) adalah kunci pertumbuhan jangka panjang!' },
                  ] },
                { id: 3, title: 'Tools produktivitas digital', type: 'Materi teks', duration: 8, done: true,
                  content: [
                    'Tools yang umum digunakan di dunia kerja untuk meningkatkan produktivitas:',
                    { type: 'example', label: 'Tools Populer', text: ['Notion/Trello: Manajemen tugas dan proyek', 'Google Calendar: Penjadwalan dan reminder', 'Pomodoro Timer: Sesi fokus 25 menit', 'Slack/Teams: Komunikasi tim real-time', 'Todoist: To-do list dan tracking habit'] },
                    { type: 'warning', text: 'Jangan sampai mengelola tools justru menyita lebih banyak waktu dari pekerjaan itu sendiri!' },
                    { type: 'tip', text: 'Mulai dengan satu tools, kuasai sepenuhnya, baru tambahkan yang lain jika benar-benar dibutuhkan.' },
                  ] },
                { id: 4, title: 'Kuis akhir modul', type: '5 soal', duration: 8, done: true,
                  content: [
                    'Uji pemahamanmu tentang manajemen waktu dan prioritas melalui 5 soal pilihan ganda berbasis skenario kerja nyata.',
                    { type: 'quiz', questions: [
                      { question: 'Kamu punya 4 tugas: (A) Laporan deadline besok, (B) Meeting rutin, (C) Belajar skill baru, (D) Scroll media sosial. Mana yang masuk Kuadran 2 Eisenhower?', options: ['A', 'B', 'C', 'D'], correct: 2, explanation: 'Kuadran 2 adalah tugas penting tapi tidak mendesak seperti belajar skill baru, yang krusial untuk pertumbuhan jangka panjang.' },
                      { question: 'Prinsip utama manajemen waktu yang efektif adalah:', options: ['Bekerja lebih lama', 'Multitasking sebanyak mungkin', 'Fokus pada prioritas tertinggi', 'Menyelesaikan tugas termudah dulu'], correct: 2, explanation: 'Manajemen waktu efektif bukan soal bekerja lebih keras, tapi fokus pada hal yang benar-benar penting dan berdampak.' },
                      { question: 'Saat ada interupsi mendadak di tengah deep work, respons terbaik:', options: ['Langsung handle interupsi', 'Abaikan total', 'Catat dulu, selesaikan fokus saat ini, baru handle', 'Marah karena terganggu'], correct: 2, explanation: 'Catat interupsi agar tidak lupa, selesaikan fokus saat ini untuk menjaga momentum, baru handle interupsi setelahnya.' },
                      { question: 'Tools produktivitas sebaiknya:', options: ['Pakai sebanyak mungkin', 'Pilih 1-2 yang sesuai kebutuhan dan konsisten', 'Ganti-ganti setiap minggu', 'Tidak perlu, cukup ingatan'], correct: 1, explanation: 'Terlalu banyak tools justru membuang waktu. Pilih yang sesuai kebutuhan dan gunakan secara konsisten.' },
                      { question: 'Tanda kamu terjebak di Kuadran 1 (krisis) terus-menerus:', options: ['Selalu santai dan tenang', 'Terus-menerus firefighting dan stres', 'Punya banyak waktu luang', 'Fokus pada pengembangan diri'], correct: 1, explanation: 'Terjebak di Kuadran 1 berarti selalu dalam mode krisis dan firefighting. Solusinya: alokasikan waktu untuk Kuadran 2 (perencanaan dan pencegahan).' },
                    ] },
                  ] },
                { id: 5, title: 'Proyek akhir', type: 'Latihan praktik', duration: 15, done: true,
                  content: [
                    'Buat rencana kerja mingguan menggunakan matriks Eisenhower untuk pekerjaanmu saat ini atau simulasi pekerjaan yang kamu inginkan.',
                    { type: 'steps', label: 'Langkah Pengerjaan', items: ['Identifikasi minimal 10 tugas yang kamu hadapi', 'Kategorikan setiap tugas ke dalam 4 kuadran Eisenhower', 'Jelaskan alasan menempatkan tugas di kuadran tersebut', 'Buat jadwal eksekusi berdasarkan prioritas', 'Evaluasi hasilnya setelah 1 minggu'] },
                    { type: 'tip', text: 'Proyek ini akan membantu kamu melihat pola kerja sendiri dan menemukan area yang bisa ditingkatkan. Lakukan secara konsisten!' },
                  ] },
            ],
        },
    ],
    'Kesehatan': [
        {
            id: 5, category: 'K3', categoryColor: '#86efac', title: 'Keselamatan di Lingkungan Medis',
            desc: 'Prosedur keselamatan dasar di lingkungan kerja medis dan klinis.',
            duration: '1 Bulan', kuis: 6, status: 'Belum',
            lessons: [
                { id: 1, title: 'Pengenalan K3 medis', type: 'Materi teks', duration: 8, done: false,
                  content: [
                    'K3 (Keselamatan dan Kesehatan Kerja) di lingkungan medis mencakup prosedur untuk melindungi tenaga kesehatan dan pasien dari risiko infeksi, kecelakaan, dan paparan bahan berbahaya.',
                    { type: 'steps', label: 'Dasar K3 Medis', items: ['Cuci tangan 6 langkah dengan benar', 'Penggunaan APD sesuai prosedur', 'Pengelolaan limbah medis terpisah', 'Prosedur darurat dan evakuasi', 'Pelaporan insiden keselamatan'] },
                    { type: 'highlight', label: 'Tanggung Jawab Bersama', text: 'Setiap tenaga kesehatan wajib memahami dan menerapkan prinsip K3 — bukan hanya untuk keselamatan diri sendiri, tapi juga untuk keselamatan pasien dan rekan kerja.' },
                  ] },
                { id: 2, title: 'APD dan penggunaannya', type: 'Materi teks + video', duration: 12, done: false,
                  content: [
                    'APD (Alat Pelindung Diri) di lingkungan medis terdiri dari: sarung tangan, masker, pelindung mata, gaun pelindung, dan sepatu tertutup.',
                    { type: 'warning', text: 'Kesalahan dalam memakai atau melepas APD justru bisa meningkatkan risiko kontaminasi. Urutan pelepasan APD sama pentingnya dengan urutan pemakainya!' },
                    { type: 'steps', label: 'Urutan Melepas APD', items: ['Lepas sarung tangan (bagian paling terkontaminasi)', 'Lepas gaun pelindung', 'Cuci tangan', 'Lepas pelindung mata', 'Lepas masker (pegang tali, jangan sentuh bagian depan)', 'Cuci tangan kembali'] },
                    { type: 'tip', text: 'Selalu lepas APD dari bagian yang paling terkontaminasi terlebih dahulu, dan cuci tangan di antara langkah-langkah kritis.' },
                  ] },
                { id: 3, title: 'Kuis akhir modul', type: '6 soal', duration: 10, done: false,
                  content: [
                    'Uji pemahamanmu tentang K3 medis melalui 6 soal skenario.',
                    { type: 'quiz', questions: [
                      { question: 'Urutan yang BENAR saat melepas APD adalah:', options: ['Masker → Sarung tangan → Gaun → Cuci tangan', 'Sarung tangan → Gaun → Cuci tangan → Masker → Cuci tangan', 'Gaun → Masker → Sarung tangan → Cuci tangan', 'Cuci tangan → Lepas semua APD'], correct: 1, explanation: 'Lepas sarung tangan dulu (paling terkontaminasi), lalu gaun, cuci tangan, baru lepas masker dan pelindung wajah, cuci tangan lagi.' },
                      { question: 'Kamu melihat rekan kerja tidak memakai sarung tangan saat menangani sampel darah. Yang harus dilakukan:', options: ['Diam saja, bukan urusanmu', 'Laporkan ke atasan tanpa memberitahu', 'Ingatkan dengan sopan tentang prosedur K3', 'Marah dan bentak di depan orang'], correct: 2, explanation: 'K3 adalah tanggung jawab bersama. Ingatkan dengan sopan untuk menjaga keselamatan semua pihak.' },
                      { question: 'Fungsi utama cuci tangan 6 langkah dalam K3 medis:', options: ['Agar tangan wangi', 'Memenuhi prosedur saja', 'Menghilangkan mikroorganisme patogen', 'Menghemat waktu'], correct: 2, explanation: 'Cuci tangan 6 langkah dirancang untuk menghilangkan mikroorganisme patogen secara efektif dari semua bagian tangan.' },
                      { question: 'Limbah medis infeksius harus dibuang di:', options: ['Tempat sampah biasa', 'Kantong plastik kuning', 'Kantong plastik hitam', 'Wastafel'], correct: 1, explanation: 'Limbah medis infeksius harus dibuang di kantong plastik kuning sesuai standar pengelolaan limbah medis.' },
                      { question: 'Saat terjadi tumpahan darah di lantai, langkah pertama:', options: ['Langsung pel dengan air', 'Pakai APD, isolasi area, baru bersihkan dengan disinfektan', 'Biarkan mengering dulu', 'Panggil cleaning service'], correct: 1, explanation: 'Prioritas: lindungi diri dengan APD, isolasi area untuk mencegah penyebaran, baru bersihkan dengan disinfektan sesuai prosedur.' },
                      { question: 'Masker bedah harus diganti setiap:', options: ['Seminggu sekali', 'Setiap hari', 'Setiap 4 jam atau saat basah/kotor', 'Saat rusak saja'], correct: 2, explanation: 'Masker bedah harus diganti setiap 4 jam, atau lebih cepat jika basah/kotor, karena efektivitasnya menurun.' },
                    ] },
                  ] },
            ],
        },
    ],
    'Manufaktur': [
        {
            id: 6, category: 'Standar Industri', categoryColor: '#93c5fd', title: 'Quality Control Dasar',
            desc: 'Memahami standar kualitas produk dan proses inspeksi di lini produksi.',
            duration: '1 Bulan', kuis: 5, status: 'Belum',
            lessons: [
                { id: 1, title: 'Pengenalan QC', type: 'Materi teks', duration: 7, done: false,
                  content: [
                    'Quality Control (QC) adalah proses memastikan produk yang dihasilkan memenuhi standar kualitas yang telah ditetapkan.',
                    { type: 'highlight', label: 'Prinsip Dasar QC', text: 'Cegah cacat sejak awal lebih baik daripada memperbaiki di akhir. Biaya perbaikan produk cacat jauh lebih besar dari biaya pencegahan.' },
                    { type: 'tip', text: 'QC bukan hanya tugas tim khusus — setiap pekerja di lini produksi bertanggung jawab atas kualitas output mereka.' },
                  ] },
                { id: 2, title: 'Proses inspeksi produk', type: 'Materi teks + contoh', duration: 10, done: false,
                  content: [
                    'Inspeksi produk dilakukan di beberapa titik kritis dalam proses produksi untuk memastikan kualitas di setiap tahap.',
                    { type: 'steps', label: 'Titik Inspeksi', items: ['Incoming: Inspeksi bahan baku yang masuk', 'In-process: Inspeksi selama produksi berlangsung', 'Final: Inspeksi sebelum pengiriman ke pelanggan'] },
                    { type: 'example', label: 'Metode Inspeksi', text: ['Pemeriksaan visual: Cek cacat fisik yang terlihat', 'Pengukuran dimensi: Verifikasi ukuran sesuai spesifikasi', 'Uji fungsi: Pastikan produk berfungsi dengan baik', 'Sampling statistik: Inspeksi sampel representatif'] },
                    { type: 'warning', text: 'Dokumentasi hasil inspeksi wajib dilakukan untuk keperluan traceability dan audit!' },
                  ] },
                { id: 3, title: 'Kuis akhir modul', type: '5 soal', duration: 8, done: false,
                  content: [
                    'Uji pemahamanmu tentang Quality Control melalui 5 soal berbasis skenario lini produksi.',
                    { type: 'quiz', questions: [
                      { question: 'Inspeksi "incoming" dilakukan untuk:', options: ['Produk jadi sebelum dikirim', 'Bahan baku yang baru masuk', 'Proses produksi', 'Mesin produksi'], correct: 1, explanation: 'Inspeksi incoming dilakukan pada bahan baku yang baru masuk untuk memastikan kualitas input sebelum masuk proses produksi.' },
                      { question: 'Kamu menemukan 3 produk cacat dari batch 100 unit. Tindakan QC yang tepat:', options: ['Buang 3 produk cacat, kirim sisanya', 'Inspeksi ulang seluruh batch', 'Abaikan karena hanya 3%', 'Kirim semua termasuk yang cacat'], correct: 1, explanation: 'Temuan cacat mengindikasikan potensi masalah sistemik. Inspeksi ulang seluruh batch diperlukan untuk memastikan tidak ada cacat lain.' },
                      { question: 'Prinsip "cegah cacat sejak awal" berarti:', options: ['Fokus pada inspeksi akhir', 'Kontrol kualitas di setiap tahap proses', 'Hanya cek produk jadi', 'Perbaiki semua cacat di akhir'], correct: 1, explanation: 'Pencegahan cacat dilakukan dengan kontrol kualitas di setiap tahap, bukan menunggu sampai akhir proses.' },
                      { question: 'Dokumentasi hasil inspeksi penting untuk:', options: ['Formalitas saja', 'Traceability dan audit', 'Menghabiskan kertas', 'Membuat pekerjaan lebih lama'], correct: 1, explanation: 'Dokumentasi penting untuk traceability (melacak asal-usul masalah) dan keperluan audit/sertifikasi.' },
                      { question: 'Tanggung jawab QC di lini produksi adalah:', options: ['Hanya tim QC khusus', 'Hanya supervisor', 'Setiap pekerja di lini produksi', 'Hanya manager'], correct: 2, explanation: 'Setiap pekerja bertanggung jawab atas kualitas output mereka. QC adalah tanggung jawab bersama, bukan hanya tim khusus.' },
                    ] },
                  ] },
            ],
        },
    ],
};
