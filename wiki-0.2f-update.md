# Warteg Simulator 0.2F, update wiki

## Sumber

APK `com.wartegsim.perlium`, `versionName=0.2F`, `versionCode=39`, `minSdk=29`, `targetSdk=36`. Paket `split_assetPackInstallTime.apk`. Project Godot `application/config/version="0.2F"`, Godot `4.7`, `version_ios=1.4`. Bytecode Godot `4.5.0-stable`. Lima split APK dipulled; SHA-256 cocok.

Recovery GDRE `.gdc` → `.gd`, plus `.remap`, `.res`, `.tres`, `.dlg`. REA `inspect_artifact` evidence `ev_2c0a35ba84a71c8fcb3746fae2165fdbd9665b30ef00a10c09223c3371265a10`. REA `inspect_android_package` belum bisa karena `REA_JADX_MCP_JAR`. Static recovery, bukan bukti runtime.

Diff `scripts/` 0.2E→0.2F: **389→415**, +26 baru, 73 berubah, 0 dihapus. Addons tidak ikut hitungan. Seluruh project `scripts/` dibandingkan; klaim per fitur hanya kalau source terkait diperiksa.

## Perubahan wajib

### Versi + packaging + cache
- `0.2E`→`0.2F`, `v0.2E`→`v0.2F`, `Versi 0.2E`→`Versi 0.2F`, `VERSI 0.2E`→`VERSI 0.2F`, `Warteg Simulator v0.2E`→`Warteg Simulator v0.2F`.
- `versionCode 38`→`versionCode 39`.
- Package `com.wartegsim.perlium`.
- Update README, `index.html`, `pages/`, `changelog.html`, `Versi 0.2F`, metadata, `menu`, `event`, `minigame`, `serangga`, `sms`, `cerita`, `pacaran`, `npc`, `vip`, `warteg`, `belanja`. Tambah `version_ios=1.4`, Godot `4.7`. 
- Cache `app.js?v=26`, `style.css?v=26`. Kalau edit, bump `v=26`→`v=27`, README, `index.html`, `pages/`. Jangan bingung dengan game `0.2F`. 
- 20 halaman. Tanpa halaman baru, tanpa search index/manifest baru, jangan ubah `data-page`. CSS/JS tanpa CDN baru. `img` `alt`, `width`, `height`. Fokus `solid 2px`, radius `8`, touch `44px`, aman `320px`. Jangan mengubah `iOS`, `warteg-wiki-ios-shortcut-hint`, `navigator.standalone`, `?shortcut-test=ios`, tombol `shortcut`. Tautan toko hero yang ada, jangan duplikasi. 
- Cek requirement repo. Audit lama `audit_wiki.ps1`, `audit_search.ps1`, `gate_audit.js` hilang. Jangan klaim PASS. Gunakan `verify_wiki_02e.ps1`, `audit_shortcut_02e.ps1`, atau `verify_wiki_02f.ps1`. 
- No em dash, no mojibake, no `\n`. Humanizer. No publish/commit kecuali diminta `publish`. 
- Changelog 0.2E historis. Halaman panduan versi aktif update. 

### `menu-harga.html`
- `menu.tres`: **19 +1 → 30 +1**. `items=30`, `perlengkapan=1` `minyak`. `menu_item.gd`, `warteg_menu.gd`, `resep_lauk.gd`. 
- `menu_item.gd` default `harga=3000`, `harga_modal=1500`, `porsi_per_beli=5`, `stok_awal=15`, `tersedia_hari=1`, `peluang_dipesan=0,3`. Serialized `menu.tres` bisa override. 
- **+3 `Panggangan`.**
  - `ayam_panggang`, `Ayam Panggang`, `Ayam Mentah`, `bahan_dari=ayam`, `id_bahan=ayam`, `harga=11000`, `harga_modal=6000`, `peluang_dipesan=0,2`, `panggang`, `butuh_alat=panggangan`. 
  - `ikan_panggang`, `Ikan Panggang`, `Ikan Mentah`, `bahan_dari=ikan`, `id_bahan=ikan`, `harga=11000`, `harga_modal=6000`, `peluang_dipesan=0,15`, `panggang`, `butuh_alat=panggangan`. 
  - `daging_steak`, `Daging Steak`, `Daging Mentah`, `bahan_dari=empal_goreng`, `id_bahan=empal_goreng`, `harga=17000`, `harga_modal=9000`, `peluang_dipesan=0,15`, `panggang`, `butuh_alat=panggangan`. `ResepLauk.IKUT.daging_steak=empal_goreng`. Bahan `empal_goreng`. 
- `Panggangan`. `perabot_list.tres`. `id_alat=panggangan`. `Panggangan`. `maks=2`. Harga normal Rp150.000. Setelah `DiskonPerabot`, Rp127.500; `DiskonMei` bisa berlapis. `Penggorengan`, `wajan`, `maks=2`, Rp180.000. `PengaturanWarung`. 
- **+8 resep lauk.**
  - `oncom`, `Oncom`, `harga=3000`, `harga_modal=1500`, `nama_bahan=Oncom mentah`, `peluang=0,25`. 
  - `tumis_buncis`, `Tumis Buncis`, `harga=3500`, `harga_modal=1700`, `nama_bahan=Buncis`, `peluang=0,25`. 
  - `tumis_tauge`, `Tumis Tauge Tahu`, `harga=3500`, `harga_modal=1800`, `nama_bahan=Tauge dan tahu`, `peluang=0,25`. 
  - `sayur_nangka`, `Sayur Nangka`, `harga=4000`, `harga_modal=2000`, `nama_bahan=Nangka muda`, `peluang=0,25`. 
  - `jamur_crispy`, `Jamur Crispy`, `harga=4500`, `harga_modal=2300`, `nama_bahan=Jamur tiram`, `peluang=0,25`. 
  - `capcay`, `Capcay Goreng`, `harga=5000`, `harga_modal=2800`, `nama_bahan=Sayur capcay`, `peluang=0,25`. 
  - `sate_usus`, `Sate Usus`, `harga=5000`, `harga_modal=2500`, `nama_bahan=Usus ayam`, `peluang=0,25`. 
  - `semur_jengkol`, `Semur Jengkol`, `harga=6500`, `harga_modal=3800`, `nama_bahan=Jengkol`, `peluang=0,2`. 
  Jangan menulis harga `ResepLauk` sebagai `menu.harga`. 
- **`ResepLauk`.** 16 total, 8 awal +8 0.2E; `PREFIKS="resep_"`. Flag `resep_`. `ResepLauk.DAFTAR`. `harga`, `buat`, `terbuka`, `terkunci_jenis`. Unlock biaya terverifikasi `oncom` Rp30.000, `tumis_buncis` Rp37.500, `tumis_tauge` Rp40.000, `sayur_nangka` Rp50.000, `jamur_crispy` Rp62.500, `capcay` Rp75.000, `sate_usus` Rp87.500, `semur_jengkol` Rp100.000. Resep lauk lama `tahu_goreng`, `tempe_goreng`, `perkedel`, `terong_balado`, `telur_balado`, `kerang_hijau`, `udang_pedas`, `empal_goreng`. 
- **`PengaturanWarung`.** `mode_masak`, `ganti_masak`, `boleh`. `semua`, `goreng`, `panggang`. `Goreng + Panggang`, `Goreng saja`, `Panggang saja`. `WartegState.punya("panggangan")`. `MenuItem.Jenis.GORENG`. `it.panggang`. `_rak_for`. 

### `TrenMakanan`
- `systems/tren_makanan.gd`. `PERIODE=7`. `HARI_PERTAMA=4`. `FAKTOR_HARGA=1.4`. `KALI_PESANAN=2`. 
- 1-2 menu per minggu. `hari_tren`. `id_menu`. `hari` `minggu`. 
- `calon`. `ResepLauk.terbuka`. `it.panggang=false`. Exclude `nasi`, `sambal_merah`, `sambal_hijau`, `lalapan`. `WartegShop.PELENGKAP`. `id`. `id_bahan`. 
- `aktif`. `kali_pesanan`. `WartegShop`. `peluang_dipesan`. `rasio_harga`. `harga_wajar`. `menu.harga`. Tren menaikkan peluang pesanan, bukan auto harga. `FAKTOR_HARGA`. 
- `TV`. `tv_spot`. `TrenMakanan.berita`. 
- `MarketPrice`. `MarketPrice`. Jangan mencampur. 

### `warteg-shop.html`, `belanja-inventory.html`, `minigame.html`, `uang-bank.html`, `tips-trik.html`
- **Etalase.** `PER_HALAMAN=8`. `WartegState.MAKS_NAMPAN=24`. `WartegState.MAKS_ETALASE=2`. **8→16→24**. `jumlah_halaman`. 
- `Etalase Tambahan`. `id_alat=etalase_tambahan`. `maks=2`. Harga normal **Rp300.000 + Rp450.000**. Setelah `DiskonPerabot`, **Rp255.000 + Rp382.500**; `DiskonMei` bisa berlapis. 
- `Nampan Stainless`. `id_alat=nampan`. `jumlah_awal=3`. `maks=24`. `maks_tanpa_syarat=8`. `per_syarat=8`. `syarat_alat=etalase_tambahan`. `harga_normal_berikut`. `harga_berikut`. `total_harga`. 
- `Panggangan`. 
- **`PengaturanWarung`.** `Pengaturan`. `PengaturanWarung`. `_qris`. `_masak`. `_minuman`. `_dispenser`. 
  - `stiker_qris`. `stiker_qris_mati`. QRIS 35%→70%. `peluang_qris`. `peluang_qris_stiker`. 
  - `panggangan`. 
  - `BahanMinuman.punya_stall`. `minuman_mati`. 
  - `dispenser_takar`. `dispenser_nyala`. `Gelas Takar`. `gelas_takar`. `muncul_setelah_alat`. `BahanMinuman.ALAT`. `stall_minuman`. Dispenser initial MATI. 
- **Kesabaran.** `kesabaran_dasar`, `kesabaran_per_item`, `kesabaran_per_gorengan`. `kali_kesabaran=1.5`. `kali_sabar_antri=3.0`. `sabar_antri_min`, `sabar_antri_max`. Jangan menukar `kali_kesabaran` + `kali_sabar_antri`. 
- **`Gerobak`.** `HargaIkan.wajar`. `MarketPrice.pengali_gerobak`. `GEROBAK_TURUN=0.15`. `GEROBAK_NAIK=0.35`. `pengali_gerobak`. `harga_maks`. `batas_bawah`. `batas_atas`. `Gerobak`. 
- `MarketPrice.pengali_jual`. `JUAL_MIN`, `JUAL_MAX`. `pasar`, `pedagang`. Jangan menulis `harga_min`. 
- `Furnitur`. 
- `Pegawai`. 

### `Furnitur`
- `furnitur.tres`. `FurniturDaftar`. `FurniturItem`. **51 furniture.** `harga`. 
- Contoh `kasur`, `Kasur Set`, Rp750.000, `tempat_tidur`. `lemari`, `Lemari Baju`, Rp400.000, `ganti_baju`. `meja_tv`, `Meja TV`, Rp850.000, `bisa_nonton`. `kulkas`, `Kulkas`, Rp650.000. `papan_catatan`, `Papan Catatan`, `FurniturItem.harga` default Rp50.000. 
- `Jenis`. `LANTAI`, `ALAS`, `DINDING`. `kategori`. `jangkar`. `alas`. `Rumah`. `Rumah` Rp10.000.000. 
- Koreksi statement `harga tiap furnitur belum terbaca`. Jangan menaruh `Panggangan`; itu `perabot_list`. 

### `Pegawai`
- `PegawaiAturan`. `assets/pegawai/aturan.tres`. `tampil_di_game=true`. `Pegawai.dirilis`. `paksa_tampil`. `Pegawai.dirilis()`. 
- `Pegawai.terbuka`. `WartegLevel2.aktif`. `WartegLevel2`. `Pak Joko`. `PegawaiIsi`. 
- Phone `pegawai`. `Pegawai`. 
- `Pegawai`. `masak`, `minum`, `potong`. `Masak`, `Minuman`, `Potong`. 0-100. 
- `maks_pegawai=3`. `maks_tanpa_gerobak=1`. `punya_gerobak`. `Gerobak.SEMUA`. +1 per Gerobak dimiliki. `Gerobak Kopi`, `Gerobak Ikan`, `gerobak_kopi`, `gerobak_ikan`. sampai 3. 
- `jumlah_pelamar=3`. `skill_pelamar_maks=49`. `potong_bawaan`. Pelamar berganti tiap hari. `nama`. `_nama_pelamar`. `Pelamar`. 
- **Upah.** `PegawaiAturan.upah=Vector2i(20000,40000)`. per waktu kerja dari saldo bank. `Pegawai.upah`. 
- **Latihan.** `latihan_hari=3`. `latihan_naik=10`. `latihan_biaya=100000`. `latihan_biaya_naik=50000`. Field aktual `latihan_biaya_naik`, bukan `latihan_biaya_nauk`. Biaya `latihan_biaya + latihan_biaya_naik * e.ikut`. +10 per latihan, maks 100. `latihan`. `ikut`. `biaya_latihan`. `alasan_latih`. 
- **Tempat.** `warteg`, `gerobak`, `ikan`. `Warteg`, `Gerobak Kopi`, `Gerobak Ikan`. `FASE_TEMPAT`, `JADWAL`. `Pagi`, `Siang`, `Malam`. `MAKS_FASE`. `Pengaturan`. 
- `warteg` siang+malam. `gerobak`, `ikan`. 
- **VIP.** `Pegawai.ID_VIP`. `Kirana`. `skill_vip=75`. `masak`, `minum`, `potong`. `VipStatus.aktif`. `Pegawai.boleh_kerja`. `VipStatus`. 
- `VipStatus` `Pegawai VIP`. 
- `simpan_laporan`. `PegawaiShift`. `DailyReport`. 
- `peluang_pergi_penuh`. 
- `Pegawai`. 

### `Outfit`, `Koleksi`, `VIP`
- `OutfitData`. `cewe_outfit5`, `Hijab Rok Lavender`. `cewek`. `standar`. `harga=300000`. `kit=false`. `deskripsi`. `Butik`. `harga_bayar`. 
- `OutfitData`. `cewe_premium6`, `Hijab Mawar Pita`. `cewek`. `premium`. `kit=false`. `deskripsi`. `OutfitPremium`. 
- `OutfitPremium`. `harga`. `HARGA`. `HARGA_IOS`. Android Rp5.000. iOS Rp9.000. `produk`. `produk=outfit_cewe_premium6`. iOS `outfit_cewe_premium6_ios`. `PurchaseService`. `ID_IOS_KHUSUS`. 
- `Premium` `OutfitPremium.daftar`. **11** =5 cowok +6 cewek. `Standar`. `cewek`. `cowok`. `Premium`. `Spesial`. `VIP`. 
- `BuketTirto`. `buket_tirto`. `Buket dari Tirto`. `Koleksi.SPESIAL`. `Dokter Tirto`. `untuk=cewek`. `BuketTirto.DESKRIPSI`. Source acquisition belum diverifikasi. 
- `WajahBustup`. `netral`. `senang`. `malu`. `kecewa`. `kaget`. `GiftPanel`. 
- `CadanganSave`. `CadanganPanel`. `TAMPIL_DI_UI=false`. `CadanganSave`. `SaveGame`. Jangan klaim export/import UI. 

### `Pacaran`, `Romansa`, `SMS`, `Relasi`, `Cerita`
- `Pacaran`. `dani`, `tirto`, `bima`, `laras`, `rani`, `putri`. 
- **+30 `_pcs`.** 5 per pacar. `_pcs1.._pcs5`. `_cs1.._cs10`. 
- `Pacaran.ADEGAN_PACARAN`. `Pacaran.date_terbuka`. `nomor`. `scene_id`. 
- `tirto`: `tirto_pcs1_canggung`, `tirto_pcs2_piknik`, `tirto_pcs3_dermaga`, `tirto_pcs4_bunga`, `tirto_pcs5_dansa`. 
- `dani`: `dani_pcs1_latihan`, `dani_pcs2_boncengan`, `dani_pcs3_sparkler`, `dani_pcs4_kupu`, `dani_pcs5_perahu`. 
- `bima`: `bima_pcs1_menu_spesial`, `bima_pcs2_salah_tuang`, `bima_pcs3_tali_sepatu`, `bima_pcs4_kucing_taman`, `bima_pcs5_lampion`. 
- `putri`: `putri_pcs1_tutup_dulu`, `putri_pcs2_satu_payung`, `putri_pcs3_kartu`, `putri_pcs4_ikan_pertama`, `putri_pcs5_ayunan`. 
- `laras`: `laras_pcs1_satu_maaf`, `laras_pcs2_meteran`, `laras_pcs3_lukisan`, `laras_pcs4_lampu_hias`, `laras_pcs5_benang_merah`. 
- `rani`: `rani_pcs1_koreksi_kafe`, `rani_pcs2_belepotan`, `rani_pcs3_ujian_cinta`, `rani_pcs4_gerbang`, `rani_pcs5_esai`. 
- `ReplayGaleri`. `_pcs`. `ReplayGaleri.nomor`. `_(p?)cs(\d+)`. `+10`. `ReplayGaleri.bisa_diputar`. `ReplayGaleri.butuh_pacaran`. `Pacaran.pacar`. 
- **`KunjunganPacar`.** `kunjungan_pacar`. 2 per pacar per minggu. `KUNJUNGAN_PER_MINGGU`. `hari_jadwal`. `waktu_hari`. `pagi`. `malam`. 
- `WartegLevel2.MAP_WARTEG`. `Pacaran.pasangan`. `KunjunganData`. `GameCalendar.Phase.PAGI`. `GameCalendar.Phase.MALAM`. `WartegState.fase_tutup`. `WartegState.kunci_fase`. 
- `KunjunganData`. `w`. `pagi`, `malam`, `semua`. `lv2`. `BahanMinuman.punya_stall`. `Kunjungan`. 
- `Ke Gunung`. `Nonton Bioskop`. `Main di Taman`. `Liat Sunset`. `Ke Akuarium`. `Pacaran.DATE_PACARAN`. `DatePantomim`. `DateBioskop`. `DateTaman`. `DateSenja`. `DateAkuarium`. 
- `KunjunganPacar`. `SceneStep`. `Kunjungan`. 
- **`Kencan mancing`.** `DateMancing`. `JEDA_HARI=2`. `ACTION=2`. `sudah_hari_ini`. 
- `ditawarkan`. `EventKampung`. `FishDB.punya_pancing`. `FishDB.current_bait`. `MancingAlat.tas`. `umpan_butuh`. `MancingAlat.tas()*2`. 
- `poin_acak`. `DatePantomim.POIN_MIN=5`. `POIN_MAKS=10`. `Relationship`. 
- `Kuncan`. 
- **`ChatPacar`.** `ngambek`, `kangen`, `menyapa`. satu per pacar per hari. `chat_pacar_hari_`. `sms_chat_hari_`. `JEDA_JAWAB`. `ChatPacarData`. `ChatPacarData.BALAS`. `SmsBalas`. `SmsTambahan.BALAS`. 
- **SMS base.** `SmsBalasPesan` **487**, 15 pengirim. `SmsRomantisData` **258**. `SmsRomantisData` + `SmsBalasPesan`. Files `sms_romantis_data.gd`, `sms_balas_pesan.gd`. 
- **SMS tambahan.** `SmsTambahan`. `SmsRomantis`. `SmsCemburu`. 
- `SmsCemburu`. `CEMBURU`, `CEMBURU_HADIAH`. `SmsTambahan`. `NOMOR_MIN=6`. `NOMOR_MAKS=8`. `_cs6`, `_cs7`, `_cs8`. 
- `SmsCemburu.catat_adegan`. `SmsCemburu.catat_hadiah`. `SmsCemburu.harian`. `rival`. 
- **Cerita.** `scenes_spesial` **128→158**. +30 `_pcs`. `.remap`. 
- `.dlg` `dialogue`. **406→493**. +87. 
- `SceneStep`. +3 `TAMPIL_CG`, `SEMBUNYI_CG`, `PERAYAAN_TAMAT`. 
- `SceneDirector`. `SpecialScene`. `SceneStep`. 
- `CgEfek`. 
- `Pacaran`. 
- **Serangga.** `BugCatchMinigame`. `Batal`. `_batal`. `BuffMakanan`. `BugSpot`. 
- **Mancing.** `MancingAlat`. `mancing_satuan`. `kail_dipakai`. `kail`. `tas`. `mancing_kail`. `mancing_tas`. 
- `KailGame`. `KailPanel`. `Keadaan.KONFIRMASI`. `Ya, selesai`. `Lanjut mancing`. `Umpan tidak kembali. Ikan yang sudah didapat tetap tersimpan.`. `akhiri`. `batal_keluar`. `konfirmasi_selesai`. 
- `DailyQuest`. `Pacaran`. `NasiBungkus`. 
- `Quest`. 

### Jangan salah menulis
- `PegawaiAturan.tampil_di_game=true`, bukan `false`. `Pegawai`. 
- `menu.tres` `30 +1`, bukan `19 +1`. 
- `Etalase` `8/16/24`, bukan `8/16`. 
- `Furnitur`. 
- `Cerita` `158`, bukan `118`, `128`. 
- `Kencan` `JEDA_HARI=2`, bukan sekali sehari. 
- `SMS` `487`, bukan `479`. 
- `SmsBalasPesan`, `SmsRomantis`, `SmsTambahan`, `SmsCemburu`, `ChatPacar`. 
- `Panggangan`. 
- `harga`, `harga_modal`, `resep_`, `menu`. 
- `harga_maks`. 
- `waktu_hari`. 
- `latihan_naik`, `latihan_biaya_naik`. 
- `CadanganSave`. 
- No runtime claim hanya dari diff statik. 

## Verify
1. `git diff`. `grep`. `0.2E`, `versionCode 38`, `v=26`, `versionCode 39`, `0.2F`, `v=27`. Jangan menghapus changelog historis. 
2. Source `menu`. `menu`. `Panggangan`. 
3. `Etalase`. 
4. `Pegawai`. 
5. `Pacaran`. `Kunjungan`. `Kencan`. 
6. `SMS`. `Sms`. 
7. `Cerita`. 
8. `Fishing`. `Serangga`. 
9. Run `verify`. `audit_shortcut`. `humanizer`. 
10. `git status`. No accidental. No em dash. 
11. No `U+FFFD`, no `A-`, no `A?`, no `A?`. 
12. Bukti output command, bukan klaim. 
