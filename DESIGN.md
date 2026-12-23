# Arah desain wiki

Reading this as: wiki rujukan game untuk pemain Indonesia, gaya buku panduan warung, dial ENERGY 1 / RHYTHM 2 / MOTION 1.

Alasan tiap keputusan:

- **Palet kertas, tinta, hijau warung.** Meniru papan menu dan buku catatan warung, bukan tampilan aplikasi SaaS. Emas dan merah hanya dipakai untuk status nilai, bukan hiasan.
- **Newsreader untuk judul, Plus Jakarta Sans untuk isi.** Judul serif memberi kesan cetak; isi sans tebal tipis lebih mudah dibaca di layar kecil.
- **Label kapital renggang** (`hero-kicker` 2,6px, `board-head small` 1,6px). Meniru judul bab buku panduan. Hanya untuk label kecil, tidak pernah untuk kalimat isi.
- **Garis papan dan garis putus-putus.** Menyusun daftar isi seperti papan menu warung, sekaligus memisahkan baris tanpa kartu.
- **Rak "Baru di 0.3B".** Empat halaman baru diberi kartu bernomor di atas peta isi, dengan garis kecil setelah nomor seperti label rak. Hanya di beranda, bukan di halaman artikel.
- **Dua tema: kertas terang dan gelap.** Tema terang jadi bawaan karena wiki dibaca sambil bermain. Tombol tema di header menyimpan pilihan di `localStorage` dan menghormati `prefers-color-scheme` saat pertama dibuka.
- **Toggle tema dan tombol ikon 44x44.** Semua target sentuh minimal 44px; fokus solid 2px hijau dengan radius 8px.
- **Gerak hanya hover, fokus, dan transisi halaman bawaan browser.** Isi halaman padat, animasi masuk akan mengganggu bacaan. `prefers-reduced-motion` mematikan semuanya.
- **Pop-up petunjuk shortcut iOS hanya sekali.** Muncul saat pertama dibuka dari Safari iPhone/iPad, bisa dibuka lagi lewat ikon header, dan memakai key `warteg-wiki-ios-shortcut-hint`.

Batas: keputusan di atas berlaku untuk halaman wiki. Halaman toko aplikasi di luar cakupan.
