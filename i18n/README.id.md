<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude lupa. PersiAlgo memberinya buku catatan.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · **Bahasa Indonesia** · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Perlu dicek penutur asli.** Belum ada penutur asli yang memeriksa terjemahan ini. Kalau ada yang terasa janggal, buka issue atau pull request.
>
> Diterjemahkan dari README bahasa Inggris dengan bantuan AI. Tombol dan pesan di layar tetap dalam bahasa Inggris, persis seperti yang akan kamu lihat. Versi bahasa Inggris adalah acuannya dan bisa jadi lebih baru. Diterjemahkan untuk PersiAlgo 0.2.3.

Percakapan panjang dengan Claude jadi lambat dan berantakan, dan percakapan baru mulai dari nol. PersiAlgo menyimpan buku catatan singkat untuk setiap proyek, di sebuah folder di komputermu: apa yang sedang kamu kerjakan, apa yang sudah kamu putuskan, apa langkah berikutnya. Setiap percakapan baru dimulai dengan membacanya. Jadi kamu bisa mulai dari awal sesering yang kamu mau, dan tidak perlu menjelaskan semuanya lagi.

Semua di PersiAlgo mengikuti satu aturan: **jangan kehilangan apa pun yang penting, jangan memuat apa pun yang tidak penting.** Setiap kata yang dibaca Claude memakan waktu dan token, begitu juga setiap menit yang kamu habiskan untuk menjelaskan ulang. PersiAlgo menjaga pekerjaanmu tetap bersambung dari satu percakapan ke percakapan berikutnya, dan selaras saat beberapa terbuka sekaligus, sementara Claude membaca sesedikit mungkin. ([Apa yang dihematnya untukmu](#what-it-saves-you))

PersiAlgo juga memperhatikan apa yang salah dan menyarankan cara memperbaiki dirinya sendiri. Tidak ada yang berubah tanpa persetujuanmu.

> [!NOTE]
> Versi 0.2, masih dalam pengujian. Bersiaplah untuk perubahan.

**Mau mulai dari mana?**
- 👀 [Cuma penasaran: ini apa?](#what-it-does)
- ⏱️ [Aku mau mencobanya (sekitar 5 menit)](#try-it-in-5-minutes)
- 🗂️ [Aku memakainya di proyek-proyekku](#everyday-use)
- 🍴 [Aku mau versi PersiAlgo-ku sendiri](#make-it-yours)
- 🛠️ [Aku developer](#for-developers)

---

## <a name="what-it-does"></a>Apa yang dilakukannya

<table>
<tr>
<th width="50%">Tanpa PersiAlgo</th>
<th width="50%">Dengan PersiAlgo</th>
</tr>
<tr>
<td valign="top">Kamu mengerjakan sesuatu bersama Claude selama satu jam. Percakapannya makin panjang, Claude mulai kehilangan arah, dan setiap balasan makin mahal karena Claude membaca ulang seluruh percakapan setiap kali. Kamu memulai percakapan baru, dan Claude sama sekali tidak tahu apa yang sedang kamu kerjakan.</td>
<td valign="top">Selama kamu bekerja, Claude menyimpan ringkasan satu halaman tentang posisi terkini, ditambah buku harian keputusan. Saat sebuah tugas selesai, Claude bilang <b>"↻ Good reset point"</b>. Kamu memulai percakapan baru, dan Claude melanjutkan dari tempat kamu berhenti, karena ia mulai dari buku catatan, bukan dari percakapan lama.</td>
</tr>
</table>

### <a name="how-it-works"></a>Cara kerjanya

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Kamu mengobrol dengan Claude"] --> B["📓 Claude terus memperbarui<br/>buku catatan sambil jalan"]
    B --> C{"Tugas selesai, atau<br/>percakapan sudah panjang?"}
    C -- "belum" --> A
    C -- "ya" --> D["↻ Good reset point:<br/>kamu ketik /clear"]
    D --> E["✨ Percakapan baru membaca<br/>buku catatan dan tiga<br/>pertukaran terakhirmu"]
    E --> A
```

### <a name="what-it-saves-you"></a>Apa yang dihematnya untukmu
- **Menjelaskan ulang.** Percakapan baru dimulai dari buku catatan, jadi kamu tidak perlu menceritakan proyek lagi, dan Claude tidak menghabiskan balasan pertamanya untuk mencari tahu posisi terkini.
- **Percakapan yang membengkak.** Claude membaca ulang seluruh percakapan sebelum setiap balasan, jadi percakapan panjang makin mahal setiap kali dan makin kacau. PersiAlgo memberi tahu kapan sebaiknya mulai dari awal, dan tidak ada yang penting yang hilang saat kamu melakukannya.
- **Yang dibuang saat pemadatan.** Saat percakapan penuh, Claude Code memadatkannya: ia menulis ringkasannya sendiri tentang yang sebelumnya, dan detail yang kamu butuhkan bisa hilang. Dengan PersiAlgo kamu memulai ulang di saat yang tepat, dan apa yang terbawa ditulis dengan sengaja, di tempat yang bisa kamu baca dan perbaiki. Kalau pemadatan tetap terjadi, Claude membaca buku catatan lagi bersama pesanmu berikutnya.
- **Membaca terlalu banyak.** Claude mulai dari beberapa file kecil dan membuka hal lain hanya kalau pertanyaanmu membutuhkannya. Ia mencari di buku harian alih-alih membacanya utuh.
- **Percakapan yang tidak selaras.** Beberapa percakapan yang terbuka di satu proyek berbagi satu buku catatan, bergantian memperbaruinya, dan melihat pekerjaan terbaru satu sama lain, jadi semuanya tetap sepaham.

PersiAlgo menimbang kedua sisi: beberapa token layak dipakai kalau itu menghindarkanmu dari menjelaskan ulang, dan tidak ada yang dimuat "untuk jaga-jaga".

### <a name="how-is-this-different-from-claudes-own-memory"></a>Apa bedanya dengan memori Claude sendiri?

Claude sudah mengingat beberapa hal. PersiAlgo mengerjakan tugas yang berbeda, dan berjalan berdampingan dengan yang lain. Kamu tidak perlu mematikan apa pun.

|  | Memori aplikasi Claude (Chat) | Memori Claude Code sendiri | PersiAlgo |
|---|---|---|---|
| **Dibuat untuk** | Mengobrol di aplikasi Claude | Claude Code, di semua proyekmu | Claude Code, satu proyek dalam satu waktu |
| **Apa yang disimpan** | Topik tentang dirimu: peranmu, preferensimu, pekerjaanmu yang sedang berjalan | Aturan yang kamu tulis untuk Claude (CLAUDE.md), dan catatan yang disimpan Claude tentang dirimu dan proyekmu | Posisi proyek ini saat ini, keputusan dan alasannya, apa yang salah, dan buku harian kata demi kata dari setiap pertukaran |
| **Di mana disimpan** | Di akun Claude-mu | CLAUDE.md ada di proyekmu. Catatan Claude sendiri ada di folder tersembunyi di folder home-mu | Folder `persi` di dalam proyekmu, tepat di samping pekerjaanmu |
| **Percakapan baru dimulai dengan** | Apa yang diingatnya tentang dirimu | Aturanmu dan catatan Claude | Keadaan proyek saat ini, ditambah tiga pertukaran terakhirmu |
| **Memberi tahu kapan mulai dari awal** | ❌ Tidak | ❌ Tidak | ✅ Ya |
| **Memperbaiki dirinya sendiri** | ❌ Tidak | ❌ Tidak | ✅ Menyarankan perubahan pada dirinya sendiri, dan kamu menyetujui satu per satu |

Singkatnya: memori Claude adalah tentang **kamu**. PersiAlgo adalah tentang **proyeknya**: posisinya hari ini, apa yang sudah diputuskan, dan apa yang berikutnya.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Lalu apa bedanya dengan alat memori lain?

Orang sudah menemukan banyak cara untuk memberi asisten AI sebuah memori. Kebanyakan masuk ke salah satu dari empat jenis.

<details>
<summary><b>Bandingkan keempat jenis</b></summary>

| Jenis | Contoh | Cara kerjanya | Dibandingkan dengan PersiAlgo |
|---|---|---|---|
| **File aturan yang kamu tulis** | CLAUDE.md, AGENTS.md, aturan Cursor | File teks berisi instruksi yang dibaca asisten di awal | Bagus untuk aturan jangka panjang seperti "always reply in British English". File ini tidak melacak sampai mana pekerjaanmu, kecuali kamu menulis ulang sendiri. PersiAlgo menambahkan satu baris ke CLAUDE.md dan menyimpan bagian yang berubah di `persi` |
| **File buku catatan yang kamu minta untuk diperbarui** | Memory Bank milik Cline | Segelintir file teks. Kamu bilang "update memory bank" saat ingin menyegarkannya | Kerabat terdekat PersiAlgo: file biasa yang bisa kamu baca. Bedanya: PersiAlgo memperbarui buku catatannya sambil jalan tanpa diminta, menulis buku harian sendiri, dan memberi tahu kapan mulai dari awal |
| **Catatan yang disimpan asisten sendiri** | Memori otomatis Claude Code | Asisten memutuskan apa yang disimpan, di folder tersembunyi di luar proyekmu | Tanpa perawatan sama sekali, tapi tidak terlihat. Buku catatan PersiAlgo ada di dalam proyek, tempat kamu bisa melihatnya, mengeditnya, dan membawanya |
| **Database memori** | Plugin claude-mem. Untuk developer yang membuat aplikasi: Mem0, Zep, Letta | Merekam apa yang terjadi ke dalam database dan mengambil kembali bagian yang relevan nanti | Kuat dan otomatis, tapi kamu tidak bisa begitu saja membukanya dan memperbaiki satu baris, dan sebagian butuh perangkat lunak tambahan yang berjalan di latar belakang. PersiAlgo hanya file teks biasa, tidak lebih |

</details>

Yang membuat PersiAlgo berbeda adalah kombinasinya: buku catatan yang bisa kamu baca, selalu diperbarui untukmu, hanya memuat yang relevan, memberi tahu kapan mulai dari awal, dan makin baik dengan persetujuanmu.

**Bisakah aku memakainya bersama yang lain?** File aturan dan memori Claude sendiri: bisa, PersiAlgo dibuat untuk berdampingan dengan keduanya. PersiAlgo meminta Claude menyimpan catatan proyek di `persi` dan fakta tentang dirimu di memori Claude sendiri, jadi tidak ada yang tersimpan dua kali. Plugin memori lain juga bisa, tapi berarti dua sistem memuat catatan di awal setiap percakapan, artinya Claude membaca lebih banyak dan mungkin catatan yang sama ada di dua tempat. Coba satu per satu. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Apakah aman? Berapa biayanya?
- 🔒 **Buku catatanmu tetap di komputermu.** Isinya file teks biasa di folder proyekmu. Buka, baca, edit sesukamu.
- 📵 **PersiAlgo tidak pernah mengirim apa pun ke mana pun dengan sendirinya.** Satu-satunya yang bisa keluar dari komputermu adalah ide perbaikan yang kamu pilih untuk dibagikan. Kamu melihat teks persisnya dulu, dan tidak ada yang terkirim tanpa persetujuanmu.
- 🆓 **Gratis dan open source** (lisensi AGPL). Kamu butuh Claude Code, yang tersedia di paket Claude berbayar (Pro ke atas). Paket gratis tidak menyertakannya.
- 🪶 **Ringan.** Di awal setiap percakapan, Claude membaca paling banyak 10.000 karakter buku catatan, sekitar tiga halaman. Menulis buku harian tidak memakan biaya apa pun, karena PersiAlgo menulisnya tanpa meminta Claude.
- ↩️ **Mudah dibatalkan.** Hapus folder `persi` dan proyeknya kembali seperti semula.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="try-it-in-5-minutes"></a>Coba dalam 5 menit

### <a name="what-you-need"></a>Yang kamu butuhkan
- **Aplikasi desktop Claude** untuk Mac atau Windows ([unduh](https://claude.com/download)), sudah masuk ke akunmu.
- **Paket Claude berbayar** (Pro atau lebih tinggi). Claude Code tidak termasuk dalam paket gratis.
- Tab **Code** di aplikasi itu. Itulah Claude Code: bagian Claude yang bekerja dengan file di sebuah folder di komputermu.

> [!NOTE]
> **Hanya Claude Code.** PersiAlgo adalah plugin Claude Code, jadi berjalan di tab Code aplikasi desktop Claude dan di Claude Code dalam terminal. Tidak berjalan di Chat aplikasi atau di claude.ai, yang tidak menjalankan plugin Claude Code.

### <a name="1-install-it-once"></a>1. Pasang (sekali saja)
1. Di tab Code, klik **+** di samping kotak pesan, lalu **Plugins**.
2. Pilih **Add marketplace** lalu ketik `kuialek/persialgo`. (Marketplace adalah daftar plugin; yang ini berisi PersiAlgo.)
3. Pasang plugin **persialgo**.

> [!IMPORTANT]
> **Pasang untuk dirimu sendiri.** Tekan **Install** langsung, atau pilih **Install for me** dari menunya, supaya PersiAlgo ada di semua proyekmu. Dua pilihan lainnya, **Install for project (shared)** dan **Install for project (personal)**, memasang PersiAlgo di satu folder saja, dan bilah untuk menyalakannya tidak pernah muncul di tempat lain.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Plugin yang satunya, **appbuildalgo**, bisa kamu lewati dulu ([apa itu](#add-on-appbuildalgo)).

<details><summary>Pakai Claude Code di terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Buat proyek latihan
Proyek hanyalah sebuah folder. Buat folder kosong, misalnya `trip-planner` di Documents-mu. Lalu mulai sesi baru di tab Code: klik kontrol folder proyek, di samping pemilih lingkungan, lalu pilih foldermu. (Pilih di sana, di aplikasi. Mengetik path folder di terminal tidak membukanya.) Pilih `trip-planner` itu sendiri, bukan Documents: [kenapa ini penting](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Nyalakan PersiAlgo
Sebuah bilah di atas kotak pesan bertuliskan **PersiAlgo isn't on in this project**. Tekan **Turn on**.

> [!TIP]
> **Kalau tidak terjadi apa-apa:** ketik `/persialgo:init` lalu tekan Enter. (Ini terjadi di versi 0.2.0 dan sudah diperbaiki di 0.2.1.)

Claude bertanya apakah kamu mau edisi **Lite** atau **Obsidian**. Jawab Lite ([apa bedanya?](#lite-or-obsidian)). Lalu ia mengajukan paling banyak tiga pertanyaan singkat: proyeknya tentang apa, apa yang sedang kamu kerjakan, dan apa pun yang tidak boleh ia lakukan. Satu kalimat untuk masing-masing sudah cukup.

### <a name="4-watch-it-remember"></a>4. Lihat ia mengingat
1. Ceritakan sesuatu pada Claude, misalnya: *"Aku merencanakan empat hari di Lisbon bulan Mei. Anggaran €800. Aku tidak suka museum."* Ngobrol tentang itu sebentar.
2. Ketik `/clear` lalu tekan Enter. Ini memulai percakapan baru: percakapan lama hilang dari pandangan Claude.
3. Tanyakan: *"Tadi kita sampai mana?"*

Claude menjawab dari buku catatan: Lisbon, Mei, €800, tanpa museum. Itulah PersiAlgo bekerja. 🎉

### <a name="what-youll-see"></a>Yang akan kamu lihat

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Di mana | Tulisannya | Artinya |
|---|---|---|
| Di atas kotak pesan | **PersiAlgo isn't on in this project** dengan dua tombol, **Turn on** dan **Not in this project** | PersiAlgo sudah terpasang tapi belum menyala di folder ini |
| Di atas kotak pesan, sebelum pesan pertamamu | **PersiAlgo · 2 recent conversations here. Load at start:** dengan **Standard**, **All recent** dan **None** | Kamu punya percakapan lain di proyek ini. Standard memuat daftar singkatnya (dan, setelah `/clear`, bagian akhir percakapan yang kamu bersihkan); All recent memuat pertukaran terbarunya; None tidak memuat apa-apa. Kalau diabaikan, Standard yang berlaku |
| Di bawah kotak pesan | **PersiAlgo on · 3 since reset · 18% full** | Sudah menyala. Angka pertama menghitung pertukaranmu sejak terakhir kali kamu mulai dari awal; angka kedua menunjukkan seberapa penuh percakapan ini |
| Di akhir sebuah balasan | **↻ Good reset point: type /clear.** | Saat yang tepat untuk memulai percakapan baru |
| Di akhir sebuah balasan | **PersiAlgo proposal: … Approve?** | Claude punya ide untuk memperbaiki PersiAlgo itu sendiri. Jawab ya atau tidak |
| Di folder proyekmu | Folder **persi** baru | Buku catatannya ([isinya apa](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="everyday-use"></a>Pemakaian sehari-hari

### <a name="the-rhythm"></a>Ritmenya
1. **Buka folder proyekmu** di tab Code dan mengobrol seperti biasa.
2. **Saat Claude bilang ↻ Good reset point, ketik `/clear`.** Claude mengatakannya saat tugas selesai, saat kamu ganti topik, atau saat percakapan sudah panjang (PersiAlgo mengingatkannya setelah 12 pertukaran, atau saat percakapan sudah setengah penuh). Tidak ada yang penting yang hilang.
3. **Kembali kapan saja,** besok atau bulan depan, dan tanya *"Tadi kita sampai mana?"*

Pakai satu folder untuk satu proyek. Masing-masing punya buku catatannya sendiri.

### <a name="open-the-projects-own-folder"></a>Buka folder milik proyek itu sendiri
PersiAlgo bekerja di folder tempat sesimu dibuka, dan menyimpan buku catatan (`persi`) tepat di dalamnya. Jadi selalu buka folder milik proyek itu sendiri, misalnya `~/Documents/trip-planner`:

```
~/Documents/              ✗ bukan folder di atasnya
└── trip-planner/         ✓ buka yang ini
    ├── persi/            ← buku catatan tinggal di sini
    └── photos/           ✗ bukan folder di dalamnya
```

- **Bukan folder di atasnya** (`~/Documents`). PersiAlgo akan menyimpan satu buku catatan untuk semua isi Documents, mencampur proyek-proyekmu, dan tidak akan melihat buku catatan di dalam `trip-planner`.
- **Bukan folder di dalamnya** (`~/Documents/trip-planner/photos`). PersiAlgo mencari buku catatan di `photos`, tidak menemukannya, lalu menawarkan untuk menyala di sana, yang akan memulai buku catatan kedua. Kalau kamu melihat **PersiAlgo isn't on in this project** di folder yang kamu tahu sudah menyala, kemungkinan kamu membuka folder yang salah.

Kamu bisa membuka beberapa percakapan di satu proyek sekaligus. Masing-masing punya buku harian dan hitungannya sendiri, dan mereka berbagi buku catatan: bergantian mengubah `state.md`, dan Claude diberi tahu saat percakapan lain mengubahnya.

### <a name="commands"></a>Perintah
Tidak perlu dihafal. Selain `/clear` dan `/persialgo:scout`, kamu juga bisa meminta dengan kata-kata biasa, seperti *"nyalakan PersiAlgo di sini"* atau *"kirim ide itu ke proyek PersiAlgo"*.

| Ketik ini | Apa yang dilakukannya | Kapan dipakai | Siapa yang bisa memulai |
|---|---|---|---|
| Tombol **Turn on**, atau `/persialgo:init` | Membuat buku catatan `persi` di folder ini dan mengajukan beberapa pertanyaan untuk mengisinya | Sekali per proyek | Kamu, atau Claude saat kamu minta |
| Tombol **Not in this project** | Menyembunyikan bilah penyala di folder ini untuk seterusnya | Untuk folder yang tidak butuh buku catatan. Kamu masih bisa mengetik `/persialgo:init` di sana nanti | Kamu |
| `/clear` | Memulai percakapan baru. Buku catatan tetap ada | Saat Claude bilang ↻ Good reset point, atau saat kamu beralih ke hal lain | **Hanya kamu** |
| `/persialgo:improve` | Mengubah apa yang salah menjadi saran untuk memperbaiki PersiAlgo, atau menjalankan saran yang sudah kamu setujui | Setelah kamu bilang ya pada sebuah **PersiAlgo proposal**, atau sesekali untuk meninjau apa yang salah | Kamu, atau Claude saat kamu bilang ya |
| `/persialgo:share` | Mengirim satu ide perbaikan ke proyek PersiAlgo di GitHub, setelah pemeriksaan privasi dan persetujuanmu ([detail](#2-share-ideas-back)) | Saat kamu ingin PersiAlgo milik semua orang ikut membaik | Kamu, atau Claude saat kamu bilang ya |
| `/persialgo:scout` | Mencari di web apa yang baru di alat-alat AI dan membahas bagaimana PersiAlgo bisa memanfaatkannya. Hanya menyarankan; tidak pernah mengubah apa pun | Sesekali, misalnya sebulan sekali | **Hanya kamu**: ketik sendiri |
| `/appbuildalgo:build` *apa yang mau dibuat* | Membangun sebuah fitur langkah demi langkah, dengan pemeriksaan di sepanjang jalan ([add-on](#add-on-appbuildalgo)) | Pekerjaan membangun yang lebih besar, kalau kamu memasang add-on-nya | Kamu, atau Claude saat kamu minta |

### <a name="whats-in-the-persi-folder"></a>Isi folder persi
| File | Apa itu | Boleh kamu edit? |
|---|---|---|
| `state.md` | Satu halaman: proyeknya tentang apa, apa yang sedang terjadi, apa berikutnya, pertanyaan terbuka, hal yang harus dihindari. Claude memperbaruinya seiring pekerjaan berjalan | Ya. Kalau ada yang salah, perbaiki, atau beri tahu Claude |
| `CONTEXT-MAP.md` | Rambu untuk Claude: "kalau kita membahas X, lihat Y". Claude membuka sebuah file hanya saat rambunya cocok, jadi ia tidak membaca semuanya setiap kali | Ya. Atau bilang *"tambahkan rambu: kalau kita membahas anggaran, lihat budget.md"* |
| `decisions.md` | Buku harian keputusan dan alasannya. Hanya ditambah, tidak diubah | Tambahkan kalau mau; jangan menulis ulang baris lama |
| `friction-log.md` | Hal-hal yang salah, seperti Claude salah paham atau mengulang pekerjaan. PersiAlgo belajar darinya | Tambahkan kalau mau |
| `thread.md` | Tiga pertukaran terbaru dari semua percakapanmu di sini, ditulis otomatis | Biarkan saja: PersiAlgo yang menulisnya |
| `log/` | Buku harian kata demi kata dari setiap pertukaran, satu file per percakapan per hari | Biarkan saja: PersiAlgo yang menulisnya |
| `settings.json` | Seberapa banyak yang dimuat PersiAlgo di awal setiap percakapan (`limits`, dalam karakter, 500 sampai 30.000), dan apa yang dimuatnya dari percakapanmu yang lain (`recentAtStart`: `auto`, `all` atau `none`). Batas yang lebih tinggi memakan lebih banyak token di setiap percakapan | Ya. Proyek yang dimulai sebelum 0.2.2 belum punya: salin dari template, atau minta Claude |
| `PRIVATE.md` | Opsional. Kalau ada, PersiAlgo tidak pernah menawarkan untuk membagikan apa pun dari proyek ini | Buat atau hapus |
| `OBSIDIAN.md` | Opsional. Menyalakan edisi Obsidian | Buat atau hapus |

### <a name="lite-or-obsidian"></a>Lite atau Obsidian?
- **Lite** (bawaan): file teks biasa. Bisa dibuka di aplikasi apa pun, dan GitHub menampilkannya dengan rapi.
- **Obsidian**: file yang sama, ditambah peta pikiran dari rambu-rambumu (`persi/map.canvas`) untuk aplikasi catatan [Obsidian](https://obsidian.md). PersiAlgo menggambarnya ulang setelah setiap balasan. Untuk beralih, tambahkan atau hapus `persi/OBSIDIAN.md`.

Kedua edisi memakai buku catatan yang sama, jadi setiap perbaikan membantu keduanya.

### <a name="private-projects"></a>Proyek pribadi
- PersiAlgo sendiri tidak pernah mengirim buku catatanmu ke mana pun.
- Kalau proyekmu ada di git dan kamu push ke suatu tempat, `state.md`, `decisions.md` dan halaman buku catatan lainnya ikut terbawa, karena itu bagian dari proyek. Buku harian kata demi kata (`log/`, `thread.md`) secara bawaan tetap di komputermu.
- Tidak mau pernah ditanya soal berbagi dari sebuah proyek? Jawab **Never from this project** saat ditanya, atau buat `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Add-on: appBuildAlgo
Untuk membuat aplikasi atau kode. Kamu jelaskan apa yang kamu mau, lalu empat pembantu bekerja bergiliran:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Kritikus<br/>memeriksa rencana,<br/>menanyakan hal yang belum jelas"] --> B["🔨 Pembangun<br/>membuatnya"]
    B --> V["🧪 Pemeriksa<br/>mengujinya"]
    V -- "gagal (sampai 3 putaran)" --> B
    V -- "lolos" --> D["📝 Pencatat<br/>menuliskan apa yang dikerjakan"]
```

Sebelum langkah berisiko, ia bertanya padamu, memakai daftar yang kamu kendalikan di `persi/APPROVALS.md`. Ia butuh PersiAlgo menyala di proyek. Pasang **appbuildalgo** dari marketplace yang sama, lalu ketik `/appbuildalgo:build` dan sebutkan apa yang ingin dibuat.

### <a name="turning-it-off"></a>Mematikannya
- **Di satu proyek:** hapus atau ganti nama folder `persi`. PersiAlgo juga menambahkan satu baris di `CLAUDE.md` yang menunjuk ke buku catatan; baris itu juga boleh kamu hapus.
- **Di mana pun:** klik **+** → **Plugins** → **Manage plugins**, cari persialgo dan hapus. Aplikasi bertanya **Remove plugin?** sebelum mencopot apa pun. Menghapus marketplace **persialgo** melakukan hal yang sama dalam satu langkah, karena menghapus marketplace juga mencopot plugin-pluginnya. Di terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Kalau ada yang terasa janggal
- **Turn on tidak berbuat apa-apa:** ketik `/persialgo:init` lalu tekan Enter. Memperbarui PersiAlgo ke 0.2.1 atau lebih baru memperbaiki tombolnya.
- **Tidak ada baris "PersiAlgo on" di bawah kotak pesan:** baris itu hanya muncul di folder tempat PersiAlgo menyala. Ketik `/clear` dan lihat lagi setelah balasan Claude berikutnya.
- **PersiAlgo tidak muncul di proyekku yang lain:** kemungkinan ia hanya dipasang untuk satu proyek. Hapus, lalu pasang lagi dengan **Install** atau **Install for me**.
- **Claude sepertinya lupa sesuatu:** tanya *"Apa isi persi/state.md?"* Kalau Claude menjawab tanpa membuka filenya, PersiAlgo bekerja dan halamannya cuma belum diperbarui. Bilang *"perbarui state.md dengan posisi kita sekarang"*.
- **Masih buntu?** Tanya Claude *"Apakah PersiAlgo dimuat di percakapan ini?"* Ia bisa melihat apakah buku catatan PersiAlgo sudah sampai.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="make-it-yours"></a>Jadikan milikmu

Ada tiga langkah, dan kamu bisa berhenti di mana saja.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Bentuk sambil jalan (tanpa pengaturan)
- **Jawab usulan.** Setiap **PersiAlgo proposal: … Approve?** berasal dari sesuatu yang salah bagimu. Kalau kamu bilang ya, Claude menjalankan `/persialgo:improve`. PersiAlgo yang terpasang diganti di setiap pembaruan, jadi ia tidak bisa mengubah dirinya sendiri. Sebagai gantinya, Claude menawarkan untuk mengirim ide itu ke proyek (langkah 2). Begitu kamu punya salinan sendiri (langkah 3), satu ya langsung mengubah salinanmu.
- **Tambahkan rambu** ke `CONTEXT-MAP.md` untuk file yang sering kamu buka lagi.
- **Jalankan `/persialgo:scout`** sesekali untuk tahu apa yang baru di alat-alat AI yang bisa membantu.

### <a name="2-share-ideas-back"></a>2. Bagikan ide kembali
Saat kamu menyetujui sebuah usulan, PersiAlgo bisa mengirimnya ke proyek sebagai ide publik (sebuah "issue" GitHub) yang bisa dibaca siapa saja. Dengan begitu setiap salinan membantu memperbaiki PersiAlgo.
- Claude bertanya dulu, dan menunjukkan teks persisnya sebelum apa pun terkirim. Setiap ya berlaku untuk satu ide.
- Teksnya menjelaskan masalah dengan istilah umum saja. Pemeriksaan bawaan menangkap path file, nama proyek dan nama orang, alamat email, tautan, dan kunci, lalu menghapusnya sebelum kamu ditanya.
- Kamu sendiri yang mengirimnya: Claude memberimu tautan ke halaman GitHub yang sudah terisi, dan tidak ada yang terkirim sampai kamu menekan **Submit**. Kamu butuh akun GitHub gratis. (Kalau kamu memakai alat baris perintah GitHub, Claude bisa mengirimkannya untukmu setelah kamu bilang ya.)

### <a name="3-get-your-own-copy"></a>3. Punya salinan sendiri
Punya salinan sendiri berarti satu ya pada usulan langsung mengubah PersiAlgo-mu, kamu yang menentukan apa yang masuk, dan kamu bisa membagikan versimu ke orang lain.

**Kenapa salinan di komputermu, bukan cuma di GitHub:** saat kamu memasang plugin, aplikasi menyimpan salinannya sendiri dan menggantinya di setiap pembaruan, jadi PersiAlgo tidak bisa mengubah salinan itu. Untuk memperbaiki diri, PersiAlgo butuh salinan yang dimuat aplikasi langsung dari folder milikmu. Fork-mu di GitHub adalah tempat salinan itu dicadangkan dan dibagikan.

> [!NOTE]
> **Lisensinya dengan bahasa sederhana:** kamu boleh memakai PersiAlgo, mengubahnya, dan membagikannya. Kalau kamu membagikan versi yang sudah diubah, bagikan dengan lisensi yang sama (AGPL-3.0-or-later), beserta kode sumbernya. Kalau kamu menjalankan versi yang sudah diubah untuk orang lain lewat jaringan, misalnya di dalam layanan online, tawarkan juga kode sumbernya kepada mereka.

**Kamu butuh** akun GitHub gratis.

1. **Buat salinanmu di GitHub.** Buka [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) lalu tekan **Fork**. Sekarang kamu punya `github.com/YOUR-NAME/persialgo`.
2. **Biarkan Claude menyiapkannya.** Buka tab Code di folder mana saja dan bilang:
   > *Aku sudah fork PersiAlgo ke github.com/YOUR-NAME/persialgo. Unduh ke folder bernama persialgo di folder home-ku, dan atur supaya aplikasi Claude memuat salinanku, bukan yang terpasang. Jelaskan setiap langkah sebelum kamu melakukannya.*

   Claude akan mengunduh salinanmu dan menautkan folder pluginnya ke `~/.claude/skills/`, tempat aplikasi mengambil plugin pribadi di setiap sesi baru. Ia juga akan mencopot PersiAlgo yang terpasang: selama yang itu masih terpasang, yang itu didahulukan dan salinanmu diabaikan. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Cek apakah berhasil.** Mulai percakapan baru dan tanya *"Salinan PersiAlgo yang mana yang dimuat?"* Claude bisa melihat folder asal ia dimuat. Perubahan pada salinanmu berlaku mulai percakapan barumu berikutnya.

**Sejak itu:**
- Saat kamu bilang ya pada sebuah usulan, Claude mengubah salinanmu dan menyimpannya sebagai langkah yang bisa kamu batalkan. Percakapan berikutnya memakai versi baru.
- Untuk menyimpan perubahanmu di GitHub, bilang *"push perubahan PersiAlgo-ku ke fork-ku"*.
- Untuk menawarkan perubahan ke proyek asli, bilang *"buka pull request untuk perubahan itu"*. Aturan privasi yang sama dengan berbagi berlaku.
- Untuk mengambil yang terbaru dari proyek asli, bilang *"ambil perubahan terbaru dari kuialek/persialgo dan beri tahu aku apa yang berubah"*.

<details>
<summary><b>Membagikan versimu ke orang lain</b></summary>

Mereka menambahkan `YOUR-NAME/persialgo` sebagai marketplace dan memasang **persialgo** dari situ, sama seperti di [Pasang](#1-install-it-once). Di terminal, cukup satu baris: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Kalau mereka sudah punya PersiAlgo, mereka menghapus marketplace **persialgo** dulu, seperti di [Mematikannya](#turning-it-off) (atau `/plugin marketplace remove persialgo` di terminal). Marketplace-mu bernama sama dengan yang asli, dan Claude Code tidak mau menambahkan marketplace kedua dengan nama yang sudah dipakai. Menghapusnya mencopot PersiAlgo, tapi proyek-proyek mereka tetap menyimpan folder `persi`, jadi catatan mereka tetap ada. Untuk kembali ke yang asli nanti, mereka melakukan hal yang sama dengan `kuialek/persialgo`.

Setiap perubahan butuh nomor versi baru, kalau tidak orang yang memasang versimu tidak akan mendapatkannya. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="for-developers"></a>Untuk developer

### <a name="layout"></a>Struktur
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Cara kerjanya, dan bintang penunjuk arah yang dipakai untuk menilai setiap perubahan: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Apa yang disampaikan ke Claude di setiap giliran: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Aturan yang tidak akan pernah bisa disentuh oleh perbaikan diri: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Menjalankan dari clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` adalah flag terminal untuk satu sesi saja. Di aplikasi desktop, tautkan folder plugin ke `~/.claude/skills/` sebagai gantinya: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Ia dimuat sebagai `persialgo@skills-dir` di setiap sesi baru, baik di aplikasi maupun terminal. Apa pun caranya, copot dulu salinan dari marketplace: plugin terpasang dengan nama yang sama didahulukan, dan salinan lainnya dilewati. Di dalam clone, `/persialgo:improve` mengubah usulan yang disetujui menjadi commit dengan entri CHANGELOG dan kenaikan versi patch.

### <a name="tests"></a>Tes
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Merilis
`plugin.json` menetapkan sebuah versi, yang mengunci salinan terpasang ke versi itu: perubahan baru sampai ke pengguna saat versinya naik. Marketplace pihak ketiga secara bawaan tidak memperbarui diri otomatis, jadi pengguna memperbaruinya sendiri (di layar Plugins aplikasi, atau `claude plugin update persialgo@persialgo`), lalu menjalankan `/reload-plugins` atau memulai ulang.

### <a name="project-memory-layout"></a>Struktur memori proyek
<details>
<summary>Fungsi setiap file di <code>persi/</code>, dan mana yang diabaikan git</summary>

```
persi/
  state.md          where things stand (always loaded)
  CONTEXT-MAP.md    gates: if X → open Y (always loaded)
  thread.md         newest 3 exchanges across conversations (written by the mod, git-ignored)
  settings.json     limits for what loads at start, and recentAtStart (auto | all | none)
  decisions.md      append-only
  friction-log.md   append-only, fuel for improvement
  log/              full history, one file per conversation and day (written by the mod, git-ignored)
  .runtime/         one file per conversation (count, newest exchanges) and the state.md lock (git-ignored)
  OBSIDIAN.md       optional switch: Obsidian edition (map.canvas, git-ignored)
  PRIVATE.md        optional switch: never offer to share from this project
```
</details>

### <a name="troubleshooting-technical"></a>Pemecahan masalah (teknis)
- Sejak v0.2 PersiAlgo berjalan di dalam Claude Code sebagai mod dan tidak butuh Node.js, jadi error "node not found" tidak mungkin berasal darinya.
- Di sesi terminal, `/context` setelah `/clear` menunjukkan seberapa kecil memori yang dimuat ulang, dan `claude --debug` mencatat setiap hook PersiAlgo yang gagal.

### <a name="translations"></a>Terjemahan
README bahasa Inggris adalah acuannya. Terjemahan di [`i18n/`](./) mengikuti bagian-bagiannya satu per satu, dan mempertahankan perintah, nama file, dan tautan persis seperti di sana. Terjemahan bisa tertinggal: kalau berbeda, yang benar adalah versi bahasa Inggris. Menemukan kesalahan dalam bahasamu? Buka issue atau pull request.

Status setiap terjemahan, dan cara memeriksa atau memperbaruinya: [i18n/README.md](README.md).

### <a name="contributing"></a>Berkontribusi
Lihat [CONTRIBUTING.md](../CONTRIBUTING.md). Kontribusi masuk dengan lisensi yang sama, setiap pull request menyebutkan gesekan yang diperbaikinya, perilaku baru dinilai dengan bintang penunjuk arah (jangan kehilangan apa pun yang penting, jangan memuat apa pun yang tidak penting), dan tidak boleh ada yang bertentangan dengannya, dan issue adalah daftar usulan publik.

## <a name="license"></a>Lisensi
AGPL-3.0-or-later (GNU Affero General Public License, versi 3 atau versi apa pun setelahnya). Lihat [LICENSE](../LICENSE). Versi sampai 0.2.2 dirilis di bawah GPL-3.0-or-later, dan tetap di bawahnya.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>
