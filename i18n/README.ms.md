<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude lupa. PersiAlgo memberinya buku nota.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · **Bahasa Melayu**
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Perlu disemak oleh penutur jati.** Belum ada penutur jati yang menyemak terjemahan ini. Jika ada yang kedengaran janggal, buka issue atau pull request.
>
> Diterjemahkan daripada README bahasa Inggeris dengan bantuan AI. Butang dan mesej pada skrin dikekalkan dalam bahasa Inggeris, seperti yang akan anda lihat. Versi bahasa Inggeris ialah rujukan dan mungkin lebih terkini. Diterjemahkan untuk PersiAlgo 0.2.3.

Perbualan yang panjang dengan Claude menjadi perlahan dan berserabut, dan perbualan baharu bermula dari kosong. PersiAlgo menyimpan buku nota ringkas bagi setiap projek, dalam folder di komputer anda: apa yang sedang anda usahakan, apa yang anda putuskan, apa yang seterusnya. Setiap perbualan baharu bermula dengan membacanya. Jadi anda boleh bermula semula sekerap yang anda mahu, dan anda tidak perlu menerangkan semuanya sekali lagi.

Segala-galanya dalam PersiAlgo mengikut satu peraturan: **jangan hilangkan apa yang penting, jangan muatkan apa yang tidak.** Setiap perkataan yang dibaca Claude memakan masa dan token, begitu juga setiap minit yang anda habiskan untuk menerangkan semula. PersiAlgo memastikan kerja anda bersambung dari satu perbualan ke perbualan seterusnya, dan seiring apabila beberapa perbualan dibuka serentak, sambil Claude membaca sesedikit yang boleh. ([Apa yang dijimatkannya](#what-it-saves-you))

Ia juga perasan apa yang tidak kena dan mencadangkan cara untuk memperbaiki dirinya. Tiada apa yang berubah tanpa persetujuan anda.

> [!NOTE]
> Versi 0.2, masih diuji. Jangkakan perubahan.

**Mahu mula dari mana?**
- 👀 [Sekadar ingin tahu: apa ini?](#what-it-does)
- ⏱️ [Saya mahu mencubanya (kira-kira 5 minit)](#try-it-in-5-minutes)
- 🗂️ [Saya menggunakannya pada projek saya](#everyday-use)
- 🍴 [Saya mahu versi PersiAlgo saya sendiri](#make-it-yours)
- 🛠️ [Saya pembangun perisian](#for-developers)

---

## <a name="what-it-does"></a>Apa yang dilakukannya

<table>
<tr>
<th width="50%">Tanpa PersiAlgo</th>
<th width="50%">Dengan PersiAlgo</th>
</tr>
<tr>
<td valign="top">Anda bekerja dengan Claude pada sesuatu selama sejam. Perbualan menjadi panjang, Claude mula hilang jejak, dan setiap balasan semakin mahal kerana Claude membaca semula seluruh perbualan setiap kali. Anda memulakan perbualan baharu, dan Claude langsung tidak tahu apa yang anda sedang lakukan.</td>
<td valign="top">Semasa anda bekerja, Claude menyimpan ringkasan satu halaman tentang kedudukan semasa, serta diari keputusan. Apabila sesuatu tugas selesai, Claude berkata <b>"↻ Good reset point"</b>. Anda memulakan perbualan baharu, dan Claude menyambung dari tempat anda berhenti, kerana ia bermula daripada buku nota, bukan daripada perbualan lama.</td>
</tr>
</table>

### <a name="how-it-works"></a>Cara ia berfungsi

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Anda berbual dengan Claude"] --> B["📓 Claude mengemas kini buku nota<br/>sepanjang anda bekerja"]
    B --> C{"Tugas selesai, atau<br/>perbualan sudah panjang?"}
    C -- "belum" --> A
    C -- "ya" --> D["↻ Good reset point:<br/>anda taip /clear"]
    D --> E["✨ Perbualan baharu membaca<br/>buku nota dan tiga pertukaran<br/>terakhir anda"]
    E --> A
```

### <a name="what-it-saves-you"></a>Apa yang dijimatkannya
- **Menerangkan semula.** Perbualan baharu bermula daripada buku nota, jadi anda tidak perlu menceritakan semula projek itu, dan Claude tidak menghabiskan balasan pertamanya untuk memahami kedudukan semasa.
- **Perbualan yang membengkak.** Claude membaca semula seluruh perbualan sebelum setiap balasan, jadi perbualan yang panjang semakin mahal setiap kali dan menjadi berserabut. PersiAlgo memberitahu anda bila patut bermula semula, dan tiada yang penting hilang apabila anda berbuat demikian.
- **Apa yang dibuang oleh pemadatan.** Apabila perbualan penuh, Claude Code memadatkannya: ia menulis ringkasannya sendiri tentang apa yang berlaku sebelumnya, dan butiran yang anda perlukan boleh hilang. Dengan PersiAlgo, anda bermula semula pada saat yang sesuai, dan apa yang dibawa ke hadapan ditulis dengan sengaja, di tempat yang boleh anda baca dan betulkan. Jika pemadatan berlaku juga, Claude membaca buku nota sekali lagi bersama mesej anda yang seterusnya.
- **Membaca terlalu banyak.** Claude bermula daripada beberapa fail kecil dan membuka yang lain hanya apabila soalan anda memerlukannya. Ia mencari dalam diari dan bukannya membacanya keseluruhan.
- **Perbualan yang tidak seiring.** Beberapa perbualan yang dibuka pada satu projek berkongsi satu buku nota, bergilir-gilir mengemas kininya dan melihat kerja terbaharu satu sama lain, jadi semuanya kekal sehaluan.

Ia menimbang kedua-dua belah: beberapa token berbaloi dibelanjakan jika ia menjimatkan anda daripada menerangkan sesuatu semula, dan tiada apa yang dimuatkan sekadar untuk berjaga-jaga.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Apa bezanya dengan memori Claude sendiri?

Claude sudah pun mengingati beberapa perkara. PersiAlgo melakukan tugas yang berbeza, dan ia berfungsi bersama yang lain. Anda tidak perlu mematikan apa-apa.

|  | Memori aplikasi Claude (Chat) | Memori Claude Code sendiri | PersiAlgo |
|---|---|---|---|
| **Dibuat untuk** | Berbual dalam aplikasi Claude | Claude Code, merentas semua projek anda | Claude Code, satu projek pada satu masa |
| **Apa yang disimpannya** | Topik tentang anda: peranan anda, keutamaan anda, kerja anda yang sedang berjalan | Peraturan yang anda tulis untuk Claude (CLAUDE.md), dan nota yang Claude simpan tentang anda dan projek anda | Kedudukan projek ini sekarang, keputusan dan sebabnya, apa yang tidak kena, dan diari kata demi kata bagi setiap pertukaran |
| **Di mana ia disimpan** | Dalam akaun Claude anda | CLAUDE.md terletak dalam projek anda. Nota Claude sendiri terletak dalam folder tersembunyi di folder utama anda | Folder `persi` di dalam projek anda, bersebelahan dengan kerja anda |
| **Perbualan baharu bermula dengan** | Apa yang diingatinya tentang anda | Peraturan anda dan nota Claude | Keadaan semasa projek, serta tiga pertukaran terakhir anda |
| **Memberitahu bila patut bermula semula** | ❌ Tidak | ❌ Tidak | ✅ Ya |
| **Memperbaiki dirinya sendiri** | ❌ Tidak | ❌ Tidak | ✅ Ia mencadangkan perubahan pada dirinya, dan anda meluluskan setiap satu |

Ringkasnya: memori Claude adalah tentang **anda**. PersiAlgo adalah tentang **projek itu**: kedudukannya hari ini, apa yang telah diputuskan dan apa yang seterusnya.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Dan apa bezanya dengan alat memori lain?

Orang ramai telah mencipta banyak cara untuk memberi pembantu AI memori. Kebanyakannya tergolong dalam salah satu daripada empat jenis.

<details>
<summary><b>Bandingkan empat jenis itu</b></summary>

| Jenis | Contoh | Cara ia berfungsi | Berbanding PersiAlgo |
|---|---|---|---|
| **Fail peraturan yang anda tulis** | CLAUDE.md, AGENTS.md, peraturan Cursor | Fail teks berisi arahan yang dibaca oleh pembantu pada permulaan | Bagus untuk peraturan kekal seperti "sentiasa balas dalam bahasa Inggeris British". Ia tidak menjejak kedudukan kerja anda, melainkan anda menulisnya semula sendiri. PersiAlgo menambah satu baris pada CLAUDE.md dan menyimpan bahagian yang berubah dalam `persi` |
| **Fail buku nota yang anda minta ia kemas kini** | Memory Bank daripada Cline | Beberapa fail teks. Anda sebut "update memory bank" apabila mahu ia disegarkan | Saudara terdekat PersiAlgo: fail biasa yang boleh anda baca. Bezanya: PersiAlgo mengemas kini buku notanya sepanjang anda bekerja tanpa diminta, menyimpan diari dengan sendiri, dan memberitahu anda bila patut bermula semula |
| **Nota yang disimpan oleh pembantu dengan sendiri** | Memori automatik Claude Code | Pembantu memutuskan apa yang hendak disimpan, dalam folder tersembunyi di luar projek anda | Tiada penyelenggaraan langsung, tetapi tersembunyi. Buku nota PersiAlgo terletak dalam projek, di mana anda boleh melihatnya, menyuntingnya dan membawanya bersama |
| **Pangkalan data memori** | Plugin claude-mem. Untuk pembangun yang membina aplikasi: Mem0, Zep, Letta | Merekod apa yang berlaku ke dalam pangkalan data dan membawa semula bahagian yang berkaitan kemudian | Berkuasa dan automatik, tetapi anda tidak boleh sekadar membukanya dan membetulkan satu baris, dan sesetengahnya memerlukan perisian tambahan yang berjalan di latar belakang. PersiAlgo hanyalah fail teks biasa, tiada yang lain |

</details>

Yang membezakan PersiAlgo ialah gabungannya: buku nota yang boleh anda baca, dikemas kini untuk anda, yang memuatkan hanya apa yang berkaitan, memberitahu anda bila patut bermula semula, dan menjadi lebih baik dengan kelulusan anda.

**Bolehkah saya menggunakannya bersama yang lain?** Fail peraturan dan memori Claude sendiri: ya, PersiAlgo dibina untuk berada di samping mereka. Ia memberitahu Claude supaya menyimpan nota projek dalam `persi` dan fakta tentang anda dalam memori Claude sendiri, jadi tiada apa yang disimpan dua kali. Plugin memori lain boleh digunakan, tetapi kemudian dua sistem memuatkan nota pada permulaan setiap perbualan, yang bermakna lebih banyak bacaan untuk Claude dan mungkin nota yang sama di dua tempat. Cuba satu demi satu. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Adakah ia selamat? Berapakah kosnya?
- 🔒 **Buku nota anda kekal di komputer anda.** Ia fail teks biasa dalam folder projek anda. Bukalah, bacalah, suntinglah.
- 📵 **PersiAlgo tidak pernah menghantar apa-apa ke mana-mana dengan sendiri.** Satu-satunya perkara yang boleh meninggalkan komputer anda ialah idea penambahbaikan yang anda pilih untuk dikongsi. Anda melihat teks tepatnya dahulu, dan tiada apa yang dihantar tanpa persetujuan anda.
- 🆓 **Ia percuma dan sumber terbuka** (lesen AGPL). Anda memerlukan Claude Code, yang disertakan dengan pelan Claude berbayar (Pro dan ke atas). Pelan percuma tidak termasuk Claude Code.
- 🪶 **Ia ringan.** Pada permulaan setiap perbualan, Claude membaca paling banyak 10,000 aksara daripada buku nota, kira-kira tiga halaman. Menyimpan diari tidak memakan kos, kerana PersiAlgo menulisnya tanpa meminta Claude.
- ↩️ **Ia mudah dibatalkan.** Padamkan folder `persi` dan projek itu kembali seperti biasa.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="try-it-in-5-minutes"></a>Cuba dalam 5 minit

### <a name="what-you-need"></a>Apa yang anda perlukan
- **Aplikasi desktop Claude** untuk Mac atau Windows ([muat turun](https://claude.com/download)), dalam keadaan log masuk.
- **Pelan Claude berbayar** (Pro atau lebih tinggi). Claude Code tidak termasuk dalam pelan percuma.
- Tab **Code** dalam aplikasi itu. Itulah Claude Code: bahagian Claude yang bekerja dengan fail dalam folder di komputer anda.

> [!NOTE]
> **Claude Code sahaja.** PersiAlgo ialah plugin Claude Code, jadi ia berfungsi dalam tab Code aplikasi desktop Claude dan dalam Claude Code di terminal. Ia tidak berfungsi dalam Chat aplikasi itu atau di claude.ai, yang tidak menjalankan plugin Claude Code.

### <a name="1-install-it-once"></a>1. Pasang (sekali sahaja)
1. Dalam tab Code, klik **+** di sebelah kotak mesej, kemudian **Plugins**.
2. Pilih **Add marketplace** dan taip `kuialek/persialgo`. (Marketplace ialah senarai plugin; yang ini mengandungi PersiAlgo.)
3. Pasang plugin **persialgo**.

> [!IMPORTANT]
> **Pasang untuk diri anda sendiri.** Tekan **Install** itu sendiri, atau pilih **Install for me** daripada menunya, supaya PersiAlgo ada dalam semua projek anda. Dua pilihan lain, **Install for project (shared)** dan **Install for project (personal)**, meletakkan PersiAlgo dalam satu folder sahaja, dan bar Turn on tidak akan muncul di tempat lain.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Anda boleh langkau plugin yang satu lagi, **appbuildalgo**, buat masa ini ([apa itu](#add-on-appbuildalgo)).

<details><summary>Menggunakan Claude Code dalam terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Buat projek latihan
Projek hanyalah sebuah folder. Buat folder kosong, contohnya `trip-planner` dalam Documents anda. Kemudian mulakan sesi baharu dalam tab Code: klik kawalan folder projek, di sebelah pemilih persekitaran, dan pilih folder anda. (Pilih di situ dalam aplikasi. Menaip laluan folder ke dalam terminal tidak membukanya.) Pilih `trip-planner` itu sendiri, bukan Documents: [kenapa ia penting](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Hidupkan PersiAlgo
Bar di atas kotak mesej menyatakan **PersiAlgo isn't on in this project**. Tekan **Turn on**.

> [!TIP]
> **Jika tiada apa yang berlaku:** taip `/persialgo:init` dan tekan Enter. (Ini berlaku dalam versi 0.2.0 dan telah dibaiki dalam 0.2.1.)

Claude bertanya sama ada anda mahu edisi **Lite** atau **Obsidian**. Pilih Lite ([apa bezanya?](#lite-or-obsidian)). Kemudian ia bertanya sehingga tiga soalan ringkas: apa projek itu, apa yang anda sedang buat, dan apa-apa yang ia tidak patut sekali-kali lakukan. Satu ayat bagi setiap soalan sudah memadai.

### <a name="4-watch-it-remember"></a>4. Lihat ia mengingat
1. Beritahu Claude sesuatu, contohnya: *"Saya merancang empat hari di Lisbon pada bulan Mei. Bajet €800. Saya tidak suka muzium."* Berbual tentangnya sebentar.
2. Taip `/clear` dan tekan Enter. Ini memulakan perbualan baharu: perbualan lama hilang dari pandangan Claude.
3. Tanya: *"Sampai mana kita tadi?"*

Claude menjawab daripada buku nota: Lisbon, Mei, €800, tiada muzium. Itulah PersiAlgo sedang berfungsi. 🎉

### <a name="what-youll-see"></a>Apa yang akan anda lihat

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Di mana | Apa yang dipaparkan | Maksudnya |
|---|---|---|
| Di atas kotak mesej | **PersiAlgo isn't on in this project** dengan dua butang, **Turn on** dan **Not in this project** | PersiAlgo sudah dipasang tetapi belum dihidupkan dalam folder ini |
| Di atas kotak mesej, sebelum mesej pertama anda | **PersiAlgo · 2 recent conversations here. Load at start:** dengan **Standard**, **All recent** dan **None** | Anda mempunyai perbualan lain dalam projek ini. Standard memuatkan senarai ringkasnya (dan, selepas `/clear`, penghujung perbualan yang anda kosongkan); All recent memuatkan pertukaran terbaharunya; None tidak memuatkan apa-apa. Jika diabaikan, Standard yang digunakan |
| Di bawah kotak mesej | **PersiAlgo on · 3 since reset · 18% full** | Ia sudah hidup. Nombor pertama mengira pertukaran anda sejak kali terakhir anda bermula semula; nombor kedua menunjukkan setakat mana perbualan ini sudah penuh |
| Di hujung balasan | **↻ Good reset point: type /clear.** | Saat yang sesuai untuk memulakan perbualan baharu |
| Di hujung balasan | **PersiAlgo proposal: … Approve?** | Claude ada idea untuk memperbaiki PersiAlgo itu sendiri. Jawab ya atau tidak |
| Dalam folder projek anda | Folder **persi** baharu | Buku nota ([apa isinya](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="everyday-use"></a>Penggunaan harian

### <a name="the-rhythm"></a>Rentaknya
1. **Buka folder projek anda** dalam tab Code dan berbual seperti biasa.
2. **Apabila Claude berkata ↻ Good reset point, taip `/clear`.** Claude mengatakannya apabila tugas selesai, apabila anda menukar topik, atau apabila perbualan sudah panjang (PersiAlgo mengingatkannya selepas 12 pertukaran, atau apabila perbualan sudah separuh penuh). Tiada yang penting hilang.
3. **Kembalilah bila-bila masa,** esok atau bulan depan, dan tanya *"Sampai mana kita tadi?"*

Gunakan satu folder bagi setiap projek. Setiap satu mendapat buku notanya sendiri.

### <a name="open-the-projects-own-folder"></a>Buka folder milik projek itu sendiri
PersiAlgo bekerja dalam folder tempat sesi anda dibuka, dan menyimpan buku nota (`persi`) betul-betul di dalamnya. Jadi sentiasa buka folder milik projek itu sendiri, contohnya `~/Documents/trip-planner`:

```
~/Documents/              ✗ bukan folder di atasnya
└── trip-planner/         ✓ buka yang ini
    ├── persi/            ← buku nota tinggal di sini
    └── photos/           ✗ bukan folder di dalamnya
```

- **Bukan folder di atasnya** (`~/Documents`). PersiAlgo akan menyimpan satu buku nota untuk semua yang ada dalam Documents, mencampurkan projek-projek anda, dan ia tidak akan nampak buku nota di dalam `trip-planner`.
- **Bukan folder di dalamnya** (`~/Documents/trip-planner/photos`). PersiAlgo mencari buku nota dalam `photos`, tidak menjumpainya, dan menawarkan untuk dihidupkan di situ, yang akan memulakan buku nota kedua. Jika anda nampak **PersiAlgo isn't on in this project** dalam folder yang anda tahu ia sudah hidup, anda mungkin telah membuka folder yang salah.

Anda boleh membuka beberapa perbualan dalam satu projek serentak. Setiap satu menyimpan diari dan kiraannya sendiri, dan semuanya berkongsi buku nota: mereka bergilir-gilir mengubah `state.md`, dan Claude diberitahu apabila perbualan lain telah mengubahnya.

### <a name="commands"></a>Arahan
Anda tidak perlu menghafalnya. Selain `/clear` dan `/persialgo:scout`, anda juga boleh meminta dengan kata-kata biasa, seperti *"hidupkan PersiAlgo di sini"* atau *"hantar idea itu kepada projek PersiAlgo"*.

| Taip ini | Apa yang dilakukannya | Bila menggunakannya | Siapa yang boleh memulakannya |
|---|---|---|---|
| Butang **Turn on**, atau `/persialgo:init` | Mencipta buku nota `persi` dalam folder ini dan bertanya beberapa soalan untuk mengisinya | Sekali bagi setiap projek | Anda, atau Claude apabila anda minta |
| Butang **Not in this project** | Menyembunyikan bar Turn on dalam folder ini untuk selamanya | Untuk folder yang tidak memerlukan buku nota. Anda masih boleh menaip `/persialgo:init` di situ kemudian | Anda |
| `/clear` | Memulakan perbualan baharu. Buku nota kekal | Apabila Claude berkata ↻ Good reset point, atau apabila anda beralih kepada sesuatu yang baharu | **Hanya anda** |
| `/persialgo:improve` | Menukar apa yang tidak kena menjadi cadangan untuk memperbaiki PersiAlgo, atau melaksanakan cadangan yang anda luluskan | Selepas anda bersetuju dengan **PersiAlgo proposal**, atau sekali-sekala untuk menyemak apa yang tidak kena | Anda, atau Claude apabila anda bersetuju |
| `/persialgo:share` | Menghantar satu idea penambahbaikan kepada projek PersiAlgo di GitHub, selepas semakan privasi dan persetujuan anda ([butiran](#2-share-ideas-back)) | Apabila anda mahu PersiAlgo semua orang juga menjadi lebih baik | Anda, atau Claude apabila anda bersetuju |
| `/persialgo:scout` | Mencari di web apa yang baharu dalam alat AI dan membincangkan bagaimana PersiAlgo boleh menggunakannya. Ia hanya mencadangkan; ia tidak pernah mengubah apa-apa | Sekali-sekala, katakan sebulan sekali | **Hanya anda**: taip sendiri |
| `/appbuildalgo:build` *apa yang hendak dibina* | Membina ciri langkah demi langkah, dengan semakan sepanjang jalan ([tambahan](#add-on-appbuildalgo)) | Kerja pembinaan yang lebih besar, jika anda memasang tambahan itu | Anda, atau Claude apabila anda minta |

### <a name="whats-in-the-persi-folder"></a>Apa yang ada dalam folder persi
| Fail | Apa itu | Bolehkah anda menyuntingnya? |
|---|---|---|
| `state.md` | Satu halaman: apa projek itu, apa yang sedang berlaku, apa yang seterusnya, soalan terbuka, perkara yang perlu dielakkan. Claude mengemas kininya seiring kerja berjalan | Ya. Jika ada yang salah, betulkannya, atau beritahu Claude |
| `CONTEXT-MAP.md` | Papan tanda untuk Claude: "apabila kita bercakap tentang X, lihat Y". Claude membuka fail hanya apabila papan tandanya sepadan, jadi ia tidak membaca semuanya setiap kali | Ya. Atau katakan *"tambah papan tanda: apabila kita bercakap tentang bajet, lihat budget.md"* |
| `decisions.md` | Diari keputusan dan sebab ia dibuat. Hanya ditambah, tidak pernah diubah | Tambah jika anda mahu; jangan tulis semula baris lama |
| `friction-log.md` | Perkara yang tidak kena, seperti Claude salah faham atau membuat semula kerja. PersiAlgo belajar daripadanya | Tambah jika anda mahu |
| `thread.md` | Tiga pertukaran terbaharu merentas perbualan anda di sini, ditulis secara automatik | Biarkan: PersiAlgo yang menulisnya |
| `log/` | Diari kata demi kata bagi setiap pertukaran, satu fail bagi setiap perbualan dan hari | Biarkan: PersiAlgo yang menulisnya |
| `settings.json` | Berapa banyak yang dimuatkan PersiAlgo pada permulaan setiap perbualan (`limits`, dalam aksara, 500 hingga 30,000), dan apa yang dimuatkannya daripada perbualan anda yang lain (`recentAtStart`: `auto`, `all` atau `none`). Had yang lebih tinggi memakan lebih banyak token dalam setiap perbualan | Ya. Projek yang dimulakan sebelum 0.2.2 tidak memilikinya: salin daripada templat, atau minta Claude |
| `PRIVATE.md` | Pilihan. Jika ia wujud, PersiAlgo tidak sekali-kali menawarkan untuk berkongsi apa-apa daripada projek ini | Cipta atau padamkannya |
| `OBSIDIAN.md` | Pilihan. Menghidupkan edisi Obsidian | Cipta atau padamkannya |

### <a name="lite-or-obsidian"></a>Lite atau Obsidian?
- **Lite** (lalai): fail teks biasa. Ia boleh dibuka dalam mana-mana aplikasi, dan GitHub memaparkannya dengan kemas.
- **Obsidian**: fail yang sama, serta peta minda papan tanda anda (`persi/map.canvas`) untuk aplikasi pencatat nota [Obsidian](https://obsidian.md). PersiAlgo melukisnya semula selepas setiap balasan. Untuk bertukar, tambah atau padam `persi/OBSIDIAN.md`.

Kedua-dua edisi menggunakan buku nota yang sama, jadi setiap penambahbaikan membantu kedua-duanya.

### <a name="private-projects"></a>Projek peribadi
- PersiAlgo sendiri tidak pernah menghantar buku nota anda ke mana-mana.
- Jika projek anda dalam git dan anda menolaknya (push) ke suatu tempat, `state.md`, `decisions.md` dan halaman buku nota yang lain ikut serta, kerana ia sebahagian daripada projek. Diari kata demi kata (`log/`, `thread.md`) kekal di komputer anda secara lalai.
- Tidak mahu ditanya tentang perkongsian daripada sesuatu projek? Jawab **Never from this project** apabila ditanya, atau cipta `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Tambahan: appBuildAlgo
Untuk membina aplikasi atau kod. Anda terangkan apa yang anda mahu, dan empat pembantu bergilir-gilir:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Pengkritik<br/>menyemak pelan,<br/>bertanya apa-apa yang kabur"] --> B["🔨 Pembina<br/>membinanya"]
    B --> V["🧪 Pengesah<br/>mengujinya"]
    V -- "gagal (sehingga 3 pusingan)" --> B
    V -- "lulus" --> D["📝 Pendokumen<br/>mencatat apa yang telah dibuat"]
```

Sebelum langkah berisiko, ia bertanya kepada anda, menggunakan senarai yang anda kawal dalam `persi/APPROVALS.md`. Ia memerlukan PersiAlgo dihidupkan dalam projek. Pasang **appbuildalgo** daripada marketplace yang sama, kemudian taip `/appbuildalgo:build` dan nyatakan apa yang anda mahu dibina.

### <a name="turning-it-off"></a>Mematikannya
- **Dalam satu projek:** padam atau namakan semula folder `persi`. PersiAlgo juga menambah satu baris pada `CLAUDE.md` yang menunjuk ke buku nota; anda boleh memadam baris itu juga.
- **Di semua tempat:** klik **+** → **Plugins** → **Manage plugins**, cari persialgo dan buangnya. Aplikasi akan bertanya **Remove plugin?** sebelum ia menyahpasang apa-apa. Membuang marketplace **persialgo** melakukan perkara yang sama dalam satu langkah, kerana membuang marketplace juga menyahpasang plugin-pluginnya. Dalam terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Jika ada sesuatu yang tidak kena
- **Turn on tidak berbuat apa-apa:** taip `/persialgo:init` dan tekan Enter. Mengemas kini PersiAlgo ke 0.2.1 atau lebih baharu membaiki butang itu.
- **Tiada baris "PersiAlgo on" di bawah kotak mesej:** ia hanya muncul dalam folder di mana PersiAlgo sudah hidup. Taip `/clear` dan lihat semula selepas balasan Claude yang seterusnya.
- **PersiAlgo tidak muncul dalam projek saya yang lain:** ia mungkin dipasang untuk satu projek sahaja. Buangnya, kemudian pasang semula dengan **Install** atau **Install for me**.
- **Claude seolah-olah terlupa sesuatu:** tanya *"Apa kata persi/state.md?"* Jika Claude menjawab tanpa membuka fail itu, PersiAlgo berfungsi dan halaman itu cuma ketinggalan. Katakan *"kemas kini state.md dengan kedudukan kita sekarang"*.
- **Masih buntu:** tanya Claude *"Adakah PersiAlgo dimuatkan dalam perbualan ini?"* Ia boleh melihat sama ada buku nota PersiAlgo sampai.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="make-it-yours"></a>Jadikan milik anda

Ada tiga langkah, dan anda boleh berhenti pada mana-mana langkah.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Bentukkan sambil jalan (tanpa persediaan)
- **Jawab cadangan.** Setiap **PersiAlgo proposal: … Approve?** datang daripada sesuatu yang tidak kena bagi anda. Jika anda bersetuju, Claude menjalankan `/persialgo:improve`. PersiAlgo yang dipasang digantikan pada setiap kemas kini, jadi ia tidak boleh mengubah dirinya sendiri. Sebaliknya, Claude menawarkan untuk menghantar idea itu kepada projek (langkah 2). Sebaik sahaja anda mempunyai salinan sendiri (langkah 3), persetujuan anda mengubah salinan anda secara terus.
- **Tambah papan tanda** pada `CONTEXT-MAP.md` untuk fail yang sering anda rujuk semula.
- **Jalankan `/persialgo:scout`** sekali-sekala untuk mendengar apa yang baharu dalam alat AI yang boleh membantu.

### <a name="2-share-ideas-back"></a>2. Kongsi idea kembali
Apabila anda meluluskan cadangan, PersiAlgo boleh menghantarnya kepada projek sebagai idea awam (satu "issue" GitHub) yang boleh dibaca oleh sesiapa. Dengan cara itu setiap salinan membantu memperbaiki PersiAlgo.
- Claude bertanya dahulu, dan menunjukkan teks tepatnya kepada anda sebelum apa-apa dihantar. Setiap persetujuan meliputi satu idea.
- Teks itu menerangkan masalah secara umum sahaja. Semakan terbina dalam mengesan laluan fail, nama projek dan nama orang, alamat e-mel, pautan dan kunci, dan semuanya dibuang sebelum anda ditanya.
- Anda sendiri yang menghantarnya: Claude memberi anda pautan ke halaman GitHub yang sudah diisi, dan tiada apa yang dihantar sehingga anda menekan **Submit**. Anda memerlukan akaun GitHub percuma. (Jika anda menggunakan alat baris arahan GitHub, Claude boleh menghantarnya untuk anda selepas persetujuan anda.)

### <a name="3-get-your-own-copy"></a>3. Dapatkan salinan anda sendiri
Salinan anda sendiri bermakna persetujuan kepada cadangan mengubah PersiAlgo anda serta-merta, anda yang menentukan apa yang dimasukkan, dan anda boleh berkongsi versi anda dengan orang lain.

**Kenapa salinan di komputer anda, bukan hanya di GitHub:** apabila anda memasang plugin, aplikasi menyimpan salinannya sendiri dan menggantikannya pada setiap kemas kini, jadi PersiAlgo tidak boleh mengubah salinan itu. Untuk memperbaiki dirinya, PersiAlgo memerlukan salinan yang dimuatkan oleh aplikasi terus daripada folder anda. Fork anda di GitHub ialah tempat salinan itu disandarkan dan dikongsi.

> [!NOTE]
> **Lesen dalam kata-kata mudah:** anda boleh menggunakan PersiAlgo, mengubahnya dan berkongsinya. Jika anda berkongsi versi yang diubah, kongsikannya di bawah lesen yang sama (AGPL-3.0-or-later), bersama kod sumbernya. Jika anda menjalankan versi yang diubah untuk orang lain melalui rangkaian, contohnya di dalam perkhidmatan dalam talian, tawarkan juga kod sumbernya kepada mereka.

**Anda perlukan** akaun GitHub percuma.

1. **Buat salinan anda di GitHub.** Buka [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) dan tekan **Fork**. Kini anda mempunyai `github.com/YOUR-NAME/persialgo`.
2. **Biar Claude menyediakannya.** Buka tab Code dalam mana-mana folder dan katakan:
   > *Saya telah fork PersiAlgo ke github.com/YOUR-NAME/persialgo. Muat turunnya ke folder bernama persialgo dalam folder utama saya, dan sediakan supaya aplikasi Claude memuatkan salinan saya dan bukannya yang dipasang. Terangkan setiap langkah sebelum anda melakukannya.*

   Claude akan memuat turun salinan anda dan memautkan folder pluginnya ke `~/.claude/skills/`, di mana aplikasi mengambil plugin peribadi dalam setiap sesi baharu. Ia juga akan menyahpasang PersiAlgo yang dipasang: selagi yang itu dipasang, ia didahulukan dan salinan anda diabaikan. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Semak sama ada ia berjaya.** Mulakan perbualan baharu dan tanya *"Salinan PersiAlgo yang mana satu dimuatkan?"* Claude boleh melihat folder tempat ia dimuatkan. Perubahan pada salinan anda berkuat kuasa mulai perbualan baharu anda yang seterusnya.

**Selepas itu:**
- Apabila anda bersetuju dengan cadangan, Claude mengubah salinan anda dan menyimpannya sebagai langkah yang boleh dibatalkan. Perbualan anda yang seterusnya menggunakan versi baharu.
- Untuk menyimpan perubahan anda di GitHub, katakan *"tolak (push) perubahan PersiAlgo saya ke fork saya"*.
- Untuk menawarkan perubahan kepada projek asal, katakan *"buka pull request untuk perubahan itu"*. Peraturan privasi yang sama seperti perkongsian terpakai.
- Untuk mendapatkan yang terbaharu daripada projek asal, katakan *"bawa masuk perubahan terkini daripada kuialek/persialgo dan beritahu saya apa yang berubah"*.

<details>
<summary><b>Berkongsi versi anda dengan orang lain</b></summary>

Mereka menambah `YOUR-NAME/persialgo` sebagai marketplace dan memasang **persialgo** daripadanya, sama seperti dalam [Pasang](#1-install-it-once). Dalam terminal, itu satu baris: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Jika mereka sudah mempunyai PersiAlgo, mereka terlebih dahulu membuang marketplace **persialgo**, seperti dalam [Mematikannya](#turning-it-off) (atau `/plugin marketplace remove persialgo` dalam terminal). Marketplace anda mempunyai nama yang sama dengan yang asal, dan Claude Code tidak akan menambah marketplace kedua di bawah nama yang sudah digunakan. Membuangnya menyahpasang PersiAlgo, tetapi projek mereka mengekalkan folder `persi` masing-masing, jadi nota mereka kekal. Untuk kembali kepada yang asal kemudian, mereka melakukan perkara yang sama dengan `kuialek/persialgo`.

Setiap perubahan memerlukan nombor versi baharu, jika tidak orang yang memasang versi anda tidak akan menerimanya. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>

---

## <a name="for-developers"></a>Untuk pembangun

### <a name="layout"></a>Susun atur
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Cara ia berfungsi, dan bintang utara yang menjadi ukuran setiap perubahan: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Apa yang diberitahu kepada Claude pada setiap giliran: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Peraturan yang tidak boleh disentuh oleh penambahbaikan kendiri: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Jalankan daripada clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` ialah flag terminal untuk satu sesi sahaja. Dalam aplikasi desktop, pautkan folder plugin ke `~/.claude/skills/` sebagai gantinya: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Ia dimuatkan sebagai `persialgo@skills-dir` dalam setiap sesi baharu, sama ada dalam aplikasi atau terminal. Walau apa pun caranya, nyahpasang salinan marketplace dahulu: plugin yang dipasang dengan nama yang sama didahulukan, dan salinan yang lain dilangkau. Dalam clone, `/persialgo:improve` menukar cadangan yang diluluskan kepada commit dengan entri CHANGELOG dan kenaikan versi patch.

### <a name="tests"></a>Ujian
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Pengeluaran versi
`plugin.json` menetapkan versi, yang mengunci salinan yang dipasang pada versi itu: perubahan sampai kepada pengguna hanya apabila versi dinaikkan. Marketplace pihak ketiga tidak dikemas kini secara automatik secara lalai, jadi pengguna mengemas kininya sendiri (dalam skrin Plugins aplikasi, atau `claude plugin update persialgo@persialgo`), kemudian menjalankan `/reload-plugins` atau memulakan semula.

### <a name="project-memory-layout"></a>Susun atur memori projek
<details>
<summary>Apa fungsi setiap fail dalam <code>persi/</code>, dan yang mana diabaikan oleh git</summary>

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

### <a name="troubleshooting-technical"></a>Penyelesaian masalah (teknikal)
- Sejak v0.2 PersiAlgo berjalan di dalam Claude Code sebagai mod dan tidak memerlukan Node.js, jadi ralat "node not found" tidak mungkin datang daripadanya.
- Dalam sesi terminal, `/context` selepas `/clear` menunjukkan betapa kecilnya memori yang dimuatkan semula, dan `claude --debug` merekod sebarang hook PersiAlgo yang gagal.

### <a name="translations"></a>Terjemahan
README bahasa Inggeris ialah rujukan. Terjemahan dalam [`i18n/`](./) mengikut bahagiannya satu demi satu, dan mengekalkan arahan, nama fail dan pautan sama seperti di sana. Ia mungkin ketinggalan: apabila berbeza, versi bahasa Inggeris yang betul. Nampak kesilapan dalam bahasa anda? Buka issue atau pull request.

Status setiap terjemahan, dan cara menyemak atau mengemas kininya: [i18n/README.md](README.md).

### <a name="contributing"></a>Sumbangan
Lihat [CONTRIBUTING.md](../CONTRIBUTING.md). Sumbangan diterima di bawah lesen yang sama, setiap pull request menamakan geseran yang dibaikinya, tingkah laku baharu dinilai berdasarkan bintang utara (jangan hilangkan apa yang penting, jangan muatkan apa yang tidak), dan tiada apa yang boleh bercanggah dengannya, dan issue ialah senarai cadangan awam.

## <a name="license"></a>Lesen
AGPL-3.0-or-later (GNU Affero General Public License, versi 3 atau mana-mana versi kemudian). Lihat [LICENSE](../LICENSE). Versi sehingga 0.2.2 dikeluarkan di bawah GPL-3.0-or-later, dan kekal di bawahnya.

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>
