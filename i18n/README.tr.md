<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude unutur. PersiAlgo ona bir defter verir.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · **Türkçe** · [한국어](README.ko.md) · [Čeština](README.cs.md) · [Tiếng Việt](README.vi.md) · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Anadili Türkçe olan biri tarafından kontrol edilmeli.** Bu çeviriyi henüz anadili Türkçe olan kimse kontrol etmedi. Yanlış görünen bir şey varsa bir issue ya da pull request aç.
>
> İngilizce README'den yapay zekâ yardımıyla çevrildi. Düğmeler ve ekrandaki mesajlar, göreceğin şekliyle İngilizce bırakıldı. Esas alınan sürüm İngilizcedir ve daha güncel olabilir. PersiAlgo 0.2.3 için çevrildi.

Claude ile uzun sohbetler yavaşlar ve karışır, yeni bir sohbet ise sıfırdan başlar. PersiAlgo her proje için bilgisayarındaki bir klasörde kısa bir defter tutar: ne üzerinde çalıştığını, neye karar verdiğini, sırada ne olduğunu. Her yeni sohbet onu okuyarak başlar. Böylece istediğin kadar sık baştan başlayabilirsin ve hiçbir şeyi bir daha baştan anlatmak zorunda kalmazsın.

PersiAlgo'daki her şey tek bir kurala uyar: **önemli olan hiçbir şeyi kaybetme, önemsiz olan hiçbir şeyi yükleme.** Claude'un okuduğu her kelime zaman ve token harcar; bir şeyleri yeniden anlatmak için harcadığın her dakika da öyle. PersiAlgo, Claude mümkün olduğunca az okurken işini bir sohbetten diğerine kesintisiz taşır ve aynı anda birkaç sohbet açıkken hepsini uyum içinde tutar. ([Sana neyi kazandırır](#what-it-saves-you))

Ayrıca neyin ters gittiğini fark eder ve kendini geliştirmenin yollarını önerir. Senin onayın olmadan hiçbir şey değişmez.

> [!NOTE]
> Sürüm 0.2, hâlâ test aşamasında. Değişiklikler olabilir.

**Nereden başlamak istersin?**
- 👀 [Sadece merak ediyorum: bu ne?](#what-it-does)
- ⏱️ [Denemek istiyorum (yaklaşık 5 dakika)](#try-it-in-5-minutes)
- 🗂️ [Projelerimde kullanıyorum](#everyday-use)
- 🍴 [Kendi PersiAlgo sürümümü istiyorum](#make-it-yours)
- 🛠️ [Geliştiriciyim](#for-developers)

---

## <a name="what-it-does"></a>Ne yapar

<table>
<tr>
<th width="50%">PersiAlgo olmadan</th>
<th width="50%">PersiAlgo ile</th>
</tr>
<tr>
<td valign="top">Claude ile bir saat boyunca bir şey üzerinde çalışıyorsun. Sohbet uzuyor, Claude ipin ucunu kaçırmaya başlıyor ve her yanıt daha pahalıya geliyor, çünkü Claude her seferinde tüm sohbeti baştan okuyor. Yeni bir sohbet açıyorsun ve Claude ne yaptığından hiç haberdar değil.</td>
<td valign="top">Sen çalışırken Claude, işlerin nerede durduğuna dair tek sayfalık bir özet ve bir karar günlüğü tutar. Bir görev bitince Claude <b>"↻ Good reset point"</b> der. Yeni bir sohbet açarsın ve Claude kaldığın yerden devam eder, çünkü eski sohbetten değil defterden başlar.</td>
</tr>
</table>

### <a name="how-it-works"></a>Nasıl çalışır

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Claude ile sohbet edersin"] --> B["📓 Claude defteri<br/>ilerledikçe güncel tutar"]
    B --> C{"Görev bitti mi, ya da<br/>sohbet uzadı mı?"}
    C -- "henüz değil" --> A
    C -- "evet" --> D["↻ Good reset point:<br/>/clear yazarsın"]
    D --> E["✨ Yeni sohbet defteri ve<br/>son üç karşılıklı<br/>mesajını okur"]
    E --> A
```

### <a name="what-it-saves-you"></a>Sana neyi kazandırır
- **Yeniden anlatmak.** Yeni bir sohbet defterden başlar; böylece projeyi yeniden anlatmazsın ve Claude ilk yanıtlarını işlerin nerede olduğunu anlamaya harcamaz.
- **Şişmiş sohbetler.** Claude her yanıttan önce tüm sohbeti yeniden okur; bu yüzden uzun bir sohbet her seferinde daha pahalıya gelir ve karışır. PersiAlgo ne zaman baştan başlaman gerektiğini söyler ve bunu yaptığında önemli hiçbir şey kaybolmaz.
- **Sıkıştırmanın attığı şeyler.** Bir sohbet dolunca Claude Code onu sıkıştırır: öncekilerin kendi özetini yazar ve ihtiyaç duyduğun ayrıntılar kaybolabilir. PersiAlgo ile bunun yerine doğru anda baştan başlarsın; aktarılanlar bilerek, okuyup düzeltebileceğin bir yere yazılmıştır. Sıkıştırma yine de olursa, Claude bir sonraki mesajınla defteri yeniden okur.
- **Fazla okumak.** Claude birkaç küçük dosyayla başlar ve başka bir şeyi yalnızca sorun gerektirdiğinde açar. Günlüğü baştan sona okumak yerine içinde arama yapar.
- **Birbirinden kopuk sohbetler.** Bir projede açık olan birkaç sohbet tek bir defteri paylaşır, sırayla günceller ve birbirlerinin en son çalışmasını görür; böylece hepsi aynı noktada kalır.

İki tarafı da tartar: bir şeyi yeniden anlatmaktan kurtaracaksa birkaç token harcamaya değer, ve hiçbir şey "ne olur ne olmaz" diye yüklenmez.

### <a name="how-is-this-different-from-claudes-own-memory"></a>Claude'un kendi belleğinden farkı ne?

Claude zaten bazı şeyleri hatırlıyor. PersiAlgo farklı bir iş yapar ve diğerleriyle yan yana çalışır. Hiçbir şeyi kapatman gerekmez.

|  | Claude uygulaması belleği (Chat) | Claude Code'un kendi belleği | PersiAlgo |
|---|---|---|---|
| **Ne için** | Claude uygulamasında sohbet etmek | Claude Code, tüm projelerinde | Claude Code, her seferinde tek proje |
| **Ne saklar** | Seninle ilgili konular: rolün, tercihlerin, devam eden işin | Claude için yazdığın kurallar (CLAUDE.md) ve Claude'un senin ve projelerin hakkında tuttuğu notlar | Bu projenin şu an nerede durduğu, kararlar ve gerekçeleri, neyin ters gittiği ve her karşılıklı mesajın kelimesi kelimesine günlüğü |
| **Nerede saklanır** | Claude hesabında | CLAUDE.md projende durur. Claude'un kendi notları ana klasöründeki gizli bir klasörde durur | Projenin içinde, işinin hemen yanında bir `persi` klasörü |
| **Yeni bir sohbet şununla başlar** | Senin hakkında hatırladıkları | Kuralların ve Claude'un notları | Projenin güncel durumu, artı son üç karşılıklı mesajın |
| **Ne zaman baştan başlayacağını söyler** | ❌ Hayır | ❌ Hayır | ✅ Evet |
| **Kendini geliştirir** | ❌ Hayır | ❌ Hayır | ✅ Kendisi için değişiklikler önerir, sen de her birini onaylarsın |

Kısacası: Claude'un belleği **seninle** ilgilidir. PersiAlgo ise **projeyle** ilgilidir: bugün nerede durduğu, neye karar verildiği ve sırada ne olduğu.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Peki diğer bellek araçlarından farkı ne?

İnsanlar yapay zekâ asistanlarına bellek kazandırmanın pek çok yolunu bulmuş. Çoğu dört türden birine girer.

<details>
<summary><b>Dört türü karşılaştır</b></summary>

| Tür | Örnekler | Nasıl çalışır | PersiAlgo ile karşılaştırma |
|---|---|---|---|
| **Senin yazdığın kural dosyaları** | CLAUDE.md, AGENTS.md, Cursor kuralları | Asistanın başta okuduğu, talimatlardan oluşan bir metin dosyası | "always reply in British English" gibi kalıcı kurallar için harika. Ama sen kendin yeniden yazmadıkça işinin nerede olduğunu takip etmez. PersiAlgo CLAUDE.md'ye bir satır ekler ve değişen kısmı `persi` içinde tutar |
| **Güncellemesini istediğin defter dosyaları** | Cline'ın Memory Bank'i | Bir avuç metin dosyası. Yenilemek istediğinde "update memory bank" dersin | PersiAlgo'nun en yakın akrabası: okuyabildiğin düz dosyalar. Fark şu: PersiAlgo defterini sen istemeden ilerledikçe günceller, günlüğü kendisi tutar ve ne zaman baştan başlaman gerektiğini söyler |
| **Asistanın kendi tuttuğu notlar** | Claude Code'un otomatik belleği | Neyi kaydedeceğine asistan karar verir; projenin dışında gizli bir klasörde | Hiç bakım gerektirmez ama göz önünde değildir. PersiAlgo'nun defteri projenin içindedir; görebilir, düzenleyebilir ve yanında götürebilirsin |
| **Bellek veritabanları** | claude-mem eklentisi. Uygulama geliştirenler için: Mem0, Zep, Letta | Olanları bir veritabanına kaydeder ve ilgili parçaları sonra geri getirir | Güçlü ve otomatik, ama öylece açıp bir satırı düzeltemezsin ve bazıları arka planda çalışan ek yazılım ister. PersiAlgo düz metin dosyalarından ibarettir, başka bir şey değil |

</details>

PersiAlgo'yu ayıran şey bu bileşimdir: okuyabildiğin, senin için güncel tutulan, yalnızca gerekeni yükleyen, ne zaman baştan başlayacağını söyleyen ve senin onayınla gelişen bir defter.

**Diğerleriyle birlikte kullanabilir miyim?** Kural dosyaları ve Claude'un kendi belleği: evet, PersiAlgo onlarla yan yana çalışmak üzere yapıldı. Claude'a proje notlarını `persi` içinde, senin hakkındaki bilgileri ise Claude'un kendi belleğinde tutmasını söyler; böylece hiçbir şey iki kez kaydedilmez. Başka bir bellek eklentisi de mümkün, ama o zaman her sohbetin başında iki sistem not yükler; bu da Claude için daha fazla okuma ve belki aynı notun iki yerde olması demek. Her seferinde birini dene. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Güvenli mi? Maliyeti ne?
- 🔒 **Defterin bilgisayarında kalır.** Proje klasöründeki düz metin dosyalarıdır. Aç, oku, düzenle.
- 📵 **PersiAlgo kendi başına hiçbir yere hiçbir şey göndermez.** Bilgisayarından çıkabilecek tek şey, paylaşmayı seçtiğin bir iyileştirme fikridir. Önce metnin tam hâlini görürsün ve onayın olmadan hiçbir şey gitmez.
- 🆓 **Ücretsiz ve açık kaynak** (AGPL lisansı). Claude Code gerekir; bu da Claude'un ücretli planlarıyla (Pro ve üstü) gelir. Ücretsiz plan bunu içermez.
- 🪶 **Hafiftir.** Her sohbetin başında Claude en fazla 10.000 karakterlik defter okur, yaklaşık üç sayfa. Günlük tutmanın hiçbir maliyeti yoktur, çünkü PersiAlgo onu Claude'dan istemeden yazar.
- ↩️ **Geri alması kolaydır.** `persi` klasörünü sil, proje eski hâline döner.

<p align="right"><a href="#readme-top">↑ Başa dön</a></p>

---

## <a name="try-it-in-5-minutes"></a>5 dakikada dene

### <a name="what-you-need"></a>Neye ihtiyacın var
- Mac veya Windows için **Claude masaüstü uygulaması** ([indir](https://claude.com/download)), oturum açılmış hâlde.
- **Ücretli bir Claude planı** (Pro veya üstü). Claude Code ücretsiz plana dahil değildir.
- O uygulamadaki **Code** sekmesi. Claude Code budur: Claude'un, bilgisayarındaki bir klasörün dosyalarıyla çalışan kısmı.

> [!NOTE]
> **Yalnızca Claude Code.** PersiAlgo bir Claude Code eklentisidir; bu yüzden Claude masaüstü uygulamasının Code sekmesinde ve terminaldeki Claude Code'da çalışır. Uygulamanın Chat bölümünde veya claude.ai'de çalışmaz, çünkü oralar Claude Code eklentilerini çalıştırmaz.

### <a name="1-install-it-once"></a>1. Kur (bir kez)
1. Code sekmesinde, mesaj kutusunun yanındaki **+** düğmesine, ardından **Plugins**'e tıkla.
2. **Add marketplace**'i seç ve `kuialek/persialgo` yaz. (Marketplace bir eklenti listesidir; bu liste PersiAlgo'yu içerir.)
3. **persialgo** eklentisini kur.

> [!IMPORTANT]
> **Kendin için kur.** Doğrudan **Install**'a bas ya da menüsünden **Install for me**'yi seç; böylece PersiAlgo tüm projelerinde olur. Diğer iki seçenek, **Install for project (shared)** ve **Install for project (personal)**, PersiAlgo'yu yalnızca tek bir klasöre koyar ve açma çubuğu başka hiçbir yerde görünmez.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Diğer eklentiyi, **appbuildalgo**'yu, şimdilik atlayabilirsin ([nedir](#add-on-appbuildalgo)).

<details><summary>Claude Code'u terminalde mi kullanıyorsun?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Bir deneme projesi oluştur
Proje dediğin bir klasördür. Boş bir klasör oluştur, örneğin Belgeler'inde `trip-planner`. Sonra Code sekmesinde yeni bir oturum başlat: ortam seçicisinin yanındaki proje klasörü seçicisine tıkla ve klasörünü seç. (Uygulamada orada seç. Bir klasörün yolunu terminale yazmak onu açmaz.) Belgeler'i değil, doğrudan `trip-planner`'ı seç: [bu neden önemli](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. PersiAlgo'yu aç
Mesaj kutusunun üstündeki bir çubukta **PersiAlgo isn't on in this project** yazar. **Turn on**'a bas.

> [!TIP]
> **Hiçbir şey olmazsa:** `/persialgo:init` yaz ve Enter'a bas. (Bu 0.2.0 sürümünde oluyordu, 0.2.1'de düzeltildi.)

Claude **Lite** mı yoksa **Obsidian** sürümünü mü istediğini sorar. Lite de ([farkı ne?](#lite-or-obsidian)). Sonra en fazla üç kısa soru sorar: projenin ne olduğu, şu an ne yaptığın ve asla yapmaması gereken bir şey olup olmadığı. Her biri için bir cümle yeter.

### <a name="4-watch-it-remember"></a>4. Hatırlamasını izle
1. Claude'a bir şey anlat, örneğin: *"Mayısta Lizbon'da dört gün geçirmeyi planlıyorum. Bütçe 800 €. Müzeleri sevmem."* Bir süre bunun hakkında konuş.
2. `/clear` yaz ve Enter'a bas. Bu yeni bir sohbet başlatır: eskisi Claude'un görüş alanından çıkar.
3. Sor: *"Nerede kalmıştık?"*

Claude defterden yanıt verir: Lizbon, mayıs, 800 €, müze yok. İşte PersiAlgo çalışıyor. 🎉

### <a name="what-youll-see"></a>Ne göreceksin

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Nerede | Ne yazar | Ne anlama gelir |
|---|---|---|
| Mesaj kutusunun üstünde | İki düğmeyle birlikte **PersiAlgo isn't on in this project**: **Turn on** ve **Not in this project** | PersiAlgo kurulu ama bu klasörde henüz açık değil |
| Mesaj kutusunun üstünde, ilk mesajından önce | **Standard**, **All recent** ve **None** ile birlikte **PersiAlgo · 2 recent conversations here. Load at start:** | Bu projede başka sohbetlerin de var. Standard bunların kısa bir listesini yükler (ve `/clear` sonrasında, temizlediğin sohbetin sonunu); All recent en yeni karşılıklı mesajlarını yükler; None hiçbir şey yüklemez. Görmezden gelirsen Standard uygulanır |
| Mesaj kutusunun altında | **PersiAlgo on · 3 since reset · 18% full** | Açık. İlk sayı, en son baştan başladığından beri yaptığın karşılıklı mesajları sayar; ikincisi bu sohbetin ne kadar dolu olduğunu gösterir |
| Bir yanıtın sonunda | **↻ Good reset point: type /clear.** | Yeni bir sohbete başlamak için iyi bir an |
| Bir yanıtın sonunda | **PersiAlgo proposal: … Approve?** | Claude'un PersiAlgo'nun kendisini geliştirmek için bir fikri var. Evet ya da hayır de |
| Proje klasöründe | Yeni bir **persi** klasörü | Defter ([içinde ne var](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Başa dön</a></p>

---

## <a name="everyday-use"></a>Günlük kullanım

### <a name="the-rhythm"></a>Ritim
1. Code sekmesinde **projenin klasörünü aç** ve her zamanki gibi sohbet et.
2. **Claude ↻ Good reset point dediğinde `/clear` yaz.** Claude bunu bir görev bittiğinde, konu değiştirdiğinde ya da sohbet uzadığında söyler (PersiAlgo ona 12 karşılıklı mesajdan sonra ya da sohbet yarı dolduğunda hatırlatır). Önemli hiçbir şey kaybolmaz.
3. **İstediğin zaman geri gel,** yarın ya da gelecek ay, ve *"Nerede kalmıştık?"* diye sor.

Her proje için bir klasör tut. Her biri kendi defterini alır.

### <a name="open-the-projects-own-folder"></a>Projenin kendi klasörünü aç
PersiAlgo oturumun hangi klasörle açıldıysa orada çalışır ve defteri (`persi`) tam onun içine koyar. Bu yüzden her zaman projenin kendi klasörünü aç, örneğin `~/Documents/trip-planner`:

```
~/Documents/              ✗ üstteki klasör değil
└── trip-planner/         ✓ bunu aç
    ├── persi/            ← defter burada yaşar
    └── photos/           ✗ içindeki bir klasör de değil
```

- **Üstteki klasör değil** (`~/Documents`). PersiAlgo Belgeler'deki her şey için tek bir defter tutar, projelerini birbirine karıştırır ve `trip-planner` içindeki defteri görmez.
- **İçindeki bir klasör de değil** (`~/Documents/trip-planner/photos`). PersiAlgo defteri `photos` içinde arar, bulamaz ve orada açılmayı önerir; bu da ikinci bir defter başlatır. Açık olduğunu bildiğin bir klasörde **PersiAlgo isn't on in this project** görürsen, büyük ihtimalle yanlış klasörü açmışsındır.

Bir projede aynı anda birkaç sohbet açık olabilir. Her biri kendi günlüğünü ve sayacını tutar, defteri ise paylaşırlar: `state.md`'yi sırayla değiştirirler ve başka bir sohbet onu değiştirdiğinde Claude'a haber verilir.

### <a name="commands"></a>Komutlar
Bunları ezberlemen gerekmez. `/clear` ve `/persialgo:scout` dışında, *"burada PersiAlgo'yu aç"* ya da *"o fikri PersiAlgo projesine gönder"* gibi düz cümlelerle de isteyebilirsin.

| Bunu yaz | Ne yapar | Ne zaman kullanılır | Kim başlatabilir |
|---|---|---|---|
| **Turn on** düğmesi ya da `/persialgo:init` | Bu klasörde `persi` defterini oluşturur ve doldurmak için birkaç soru sorar | Her projede bir kez | Sen ya da sen istediğinde Claude |
| **Not in this project** düğmesi | Bu klasörde açma çubuğunu kalıcı olarak gizler | Deftere ihtiyacı olmayan klasörler için. Sonradan orada yine de `/persialgo:init` yazabilirsin | Sen |
| `/clear` | Yeni bir sohbet başlatır. Defter kalır | Claude ↻ Good reset point dediğinde ya da başka bir şeye geçtiğinde | **Yalnızca sen** |
| `/persialgo:improve` | Ters gidenleri PersiAlgo'yu geliştirme önerilerine dönüştürür ya da onayladığın bir öneriyi uygular | Bir **PersiAlgo proposal**'a evet dedikten sonra ya da arada bir neyin ters gittiğini gözden geçirmek için | Sen ya da sen evet dediğinde Claude |
| `/persialgo:share` | Bir gizlilik kontrolü ve senin onayından sonra, bir iyileştirme fikrini GitHub'daki PersiAlgo projesine gönderir ([ayrıntılar](#2-share-ideas-back)) | Herkesin PersiAlgo'sunun da gelişmesini istediğinde | Sen ya da sen evet dediğinde Claude |
| `/persialgo:scout` | Yapay zekâ araçlarındaki yenilikleri web'de arar ve PersiAlgo'nun bunları nasıl kullanabileceğini seninle konuşur. Yalnızca önerir; hiçbir şeyi değiştirmez | Arada bir, diyelim ayda bir | **Yalnızca sen**: kendin yaz |
| `/appbuildalgo:build` *ne yapılacağı* | Bir özelliği adım adım, yol boyunca kontrollerle geliştirir ([eklenti](#add-on-appbuildalgo)) | Daha büyük geliştirme işleri, eklentiyi kurduysan | Sen ya da sen istediğinde Claude |

### <a name="whats-in-the-persi-folder"></a>persi klasöründe ne var
| Dosya | Nedir | Düzenleyebilir misin? |
|---|---|---|
| `state.md` | Tek sayfa: projenin ne olduğu, şu an ne olduğu, sırada ne olduğu, açık sorular, kaçınılacak şeyler. İş ilerledikçe Claude onu günceller | Evet. Yanlış bir şey varsa düzelt ya da Claude'a söyle |
| `CONTEXT-MAP.md` | Claude için yol tabelaları: "X'ten bahsettiğimizde Y'ye bak". Claude bir dosyayı yalnızca tabelası eşleştiğinde açar; böylece her seferinde her şeyi okumaz | Evet. Ya da *"bir tabela ekle: bütçeden bahsettiğimizde budget.md'ye bak"* de |
| `decisions.md` | Kararların ve gerekçelerinin günlüğü. Yalnızca ekleme yapılır | İstersen ekle; eski satırları yeniden yazma |
| `friction-log.md` | Ters giden şeyler; örneğin Claude'un yanlış anlaması ya da bir işi yeniden yapması. PersiAlgo bundan öğrenir | İstersen ekle |
| `thread.md` | Buradaki sohbetlerindeki en yeni üç karşılıklı mesaj, otomatik yazılır | Dokunma: PersiAlgo yazar |
| `log/` | Her karşılıklı mesajın kelimesi kelimesine günlüğü; sohbet ve gün başına bir dosya | Dokunma: PersiAlgo yazar |
| `settings.json` | PersiAlgo'nun her sohbetin başında ne kadar yüklediği (`limits`, karakter cinsinden, 500 ile 30.000 arası) ve diğer sohbetlerinden ne yüklediği (`recentAtStart`: `auto`, `all` veya `none`). Daha yüksek sınırlar her sohbette daha fazla token harcar | Evet. 0.2.2'den önce başlatılan projelerde yoktur: şablondan kopyala ya da Claude'dan iste |
| `PRIVATE.md` | İsteğe bağlı. Varsa, PersiAlgo bu projeden hiçbir şeyi paylaşmayı asla önermez | Oluştur ya da sil |
| `OBSIDIAN.md` | İsteğe bağlı. Obsidian sürümünü açar | Oluştur ya da sil |

### <a name="lite-or-obsidian"></a>Lite mı, Obsidian mı?
- **Lite** (varsayılan): düz metin dosyaları. Her uygulamada açılır ve GitHub onları güzel gösterir.
- **Obsidian**: aynı dosyalar, artı not uygulaması [Obsidian](https://obsidian.md) için yol tabelalarının bir zihin haritası (`persi/map.canvas`). PersiAlgo onu her yanıttan sonra yeniden çizer. Geçiş yapmak için `persi/OBSIDIAN.md` ekle ya da sil.

İki sürüm de aynı defteri kullanır; böylece her iyileştirme ikisine de yarar.

### <a name="private-projects"></a>Özel projeler
- PersiAlgo'nun kendisi defterini hiçbir yere göndermez.
- Projen git'teyse ve onu bir yere push edersen, `state.md`, `decisions.md` ve defterin diğer sayfaları da onunla gider, çünkü projenin parçasıdırlar. Kelimesi kelimesine günlük (`log/`, `thread.md`) varsayılan olarak bilgisayarında kalır.
- Bir projeden paylaşım konusunda hiç sorulmak istemiyor musun? Sorulduğunda **Never from this project** diye yanıtla ya da `persi/PRIVATE.md` oluştur.

### <a name="add-on-appbuildalgo"></a>Eklenti: appBuildAlgo
Uygulama ya da kod geliştirmek için. Ne istediğini anlatırsın, dört yardımcı sırayla çalışır:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Eleştirmen<br/>planı kontrol eder,<br/>belirsiz olanı sana sorar"] --> B["🔨 Yapıcı<br/>onu yapar"]
    B --> V["🧪 Doğrulayıcı<br/>test eder"]
    V -- "başarısız (en fazla 3 tur)" --> B
    V -- "geçer" --> D["📝 Belgeleyici<br/>yapılanları yazar"]
```

Riskli adımlardan önce, `persi/APPROVALS.md` içinde senin yönettiğin bir listeye göre sana sorar. Projede PersiAlgo'nun açık olması gerekir. Aynı marketplace'ten **appbuildalgo**'yu kur, sonra `/appbuildalgo:build` yaz ve ne yapılmasını istediğini söyle.

### <a name="turning-it-off"></a>Kapatmak
- **Tek bir projede:** `persi` klasörünü sil ya da adını değiştir. PersiAlgo ayrıca `CLAUDE.md`'ye deftere işaret eden bir satır ekledi; o satırı da silebilirsin.
- **Her yerde:** **+** → **Plugins** → **Manage plugins**'e tıkla, persialgo'yu bul ve kaldır. Uygulama bir şeyi kaldırmadan önce **Remove plugin?** diye sorar. **persialgo** marketplace'ini kaldırmak da aynı şeyi tek adımda yapar, çünkü bir marketplace'i kaldırmak eklentilerini de kaldırır. Terminalde: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Bir şeyler ters görünüyorsa
- **Turn on hiçbir şey yapmadı:** `/persialgo:init` yaz ve Enter'a bas. PersiAlgo'yu 0.2.1 veya sonrasına güncellemek düğmeyi düzeltir.
- **Mesaj kutusunun altında "PersiAlgo on" satırı yok:** yalnızca PersiAlgo'nun açık olduğu klasörlerde görünür. `/clear` yaz ve Claude'un bir sonraki yanıtından sonra tekrar bak.
- **PersiAlgo diğer projelerimde görünmüyor:** büyük ihtimalle yalnızca tek bir proje için kuruldu. Kaldır, sonra **Install** ya da **Install for me** ile yeniden kur.
- **Claude bir şeyi unutmuş gibi:** *"persi/state.md ne diyor?"* diye sor. Claude dosyayı açmadan yanıt verirse PersiAlgo çalışıyordur ve sayfa sadece güncel değildir. *"state.md'yi geldiğimiz noktaya göre güncelle"* de.
- **Hâlâ takıldın mı?** Claude'a *"PersiAlgo bu sohbette yüklü mü?"* diye sor. PersiAlgo'nun defterinin gelip gelmediğini görebilir.

<p align="right"><a href="#readme-top">↑ Başa dön</a></p>

---

## <a name="make-it-yours"></a>Kendine göre yap

Üç adım var ve herhangi birinde durabilirsin.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Kullandıkça şekillendir (kurulum yok)
- **Önerileri yanıtla.** Her **PersiAlgo proposal: … Approve?**, senin için ters giden bir şeyden doğar. Evet dersen Claude `/persialgo:improve` çalıştırır. Kurulu PersiAlgo her güncellemede değiştirilir, bu yüzden kendini değiştiremez. Bunun yerine Claude fikri projeye göndermeyi önerir (2. adım). Kendi kopyan olduğunda (3. adım), bir evet doğrudan senin kopyanı değiştirir.
- Sürekli döndüğün dosyalar için `CONTEXT-MAP.md`'ye **yol tabelaları ekle**.
- İşine yarayabilecek yapay zekâ araçlarındaki yenilikleri duymak için arada bir **`/persialgo:scout` çalıştır**.

### <a name="2-share-ideas-back"></a>2. Fikirlerini geri paylaş
Bir öneriyi onayladığında PersiAlgo onu, herkesin okuyabileceği herkese açık bir fikir (bir GitHub "issue"su) olarak projeye gönderebilir. Böylece her kopya PersiAlgo'yu geliştirmeye yardım eder.
- Claude önce sorar ve bir şey gönderilmeden önce metnin tam hâlini gösterir. Her evet tek bir fikir içindir.
- Metin sorunu yalnızca genel ifadelerle anlatır. Yerleşik bir kontrol dosya yollarını, proje ve kişi adlarını, e-posta adreslerini, bağlantıları ve anahtarları yakalar ve sana sorulmadan önce bunlar çıkarılır.
- Gönderen sensin: Claude sana önceden doldurulmuş bir GitHub sayfasının bağlantısını verir ve sen **Submit**'e basana kadar hiçbir şey gönderilmez. Ücretsiz bir GitHub hesabına ihtiyacın var. (GitHub'ın komut satırı aracını kullanıyorsan, Claude onayından sonra senin yerine gönderebilir.)

### <a name="3-get-your-own-copy"></a>3. Kendi kopyanı edin
Kendi kopyan olması, bir öneriye evet dediğinde PersiAlgo'nun hemen değişmesi, içine neyin gireceğine senin karar vermen ve sürümünü başkalarıyla paylaşabilmen demektir.

**Neden sadece GitHub'da değil, bilgisayarında bir kopya:** bir eklenti kurduğunda uygulama kendi kopyasını tutar ve her güncellemede onu değiştirir, bu yüzden PersiAlgo o kopyayı değiştiremez. Kendini geliştirmek için PersiAlgo'nun, uygulamanın doğrudan senin bir klasöründen yüklediği bir kopyaya ihtiyacı vardır. GitHub'daki fork'un, o kopyanın yedeklendiği ve paylaşıldığı yerdir.

> [!NOTE]
> **Lisans, sade bir dille:** PersiAlgo'yu kullanabilir, değiştirebilir ve paylaşabilirsin. Değiştirilmiş bir sürümü paylaşırsan, aynı lisansla (AGPL-3.0-or-later) ve kaynak koduyla birlikte paylaş. Değiştirilmiş bir sürümü başkaları için bir ağ üzerinden çalıştırırsan, örneğin bir çevrimiçi hizmetin içinde, onlara da kaynak kodunu sun.

**İhtiyacın olan:** ücretsiz bir GitHub hesabı.

1. **Kopyanı GitHub'da oluştur.** [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) adresini aç ve **Fork**'a bas. Artık `github.com/YOUR-NAME/persialgo` senin.
2. **Kurulumu Claude yapsın.** Herhangi bir klasörde Code sekmesini aç ve şunu söyle:
   > *PersiAlgo'yu github.com/YOUR-NAME/persialgo adresine fork ettim. Onu ana klasörümde persialgo adlı bir klasöre indir ve Claude uygulaması kurulu olanın yerine benim kopyamı yükleyecek şekilde ayarla. Her adımı yapmadan önce açıkla.*

   Claude kopyanı indirir ve eklenti klasörünü, uygulamanın her yeni oturumda kişisel eklentileri aldığı `~/.claude/skills/` içine bağlar. Kurulu PersiAlgo'yu da kaldırır: o kurulu olduğu sürece öncelik ondadır ve senin kopyan yok sayılır. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **İşe yaradığını kontrol et.** Yeni bir sohbet başlat ve *"Hangi PersiAlgo kopyası yüklü?"* diye sor. Claude yüklendiği klasörü görebilir. Kopyandaki değişiklikler bir sonraki yeni sohbetinden itibaren geçerli olur.

**Bundan sonra:**
- Bir öneriye evet dediğinde Claude kopyanı değiştirir ve bunu geri alabileceğin bir adım olarak kaydeder. Bir sonraki sohbetin yeni sürümü kullanır.
- Değişikliklerini GitHub'da tutmak için *"PersiAlgo değişikliklerimi fork'uma push et"* de.
- Asıl projeye bir değişiklik önermek için *"o değişiklik için bir pull request aç"* de. Paylaşımdaki gizlilik kuralları burada da geçerlidir.
- Asıl projeden en son hâli almak için *"kuialek/persialgo'daki son değişiklikleri getir ve neyin değiştiğini söyle"* de.

<details>
<summary><b>Sürümünü başkalarıyla paylaşmak</b></summary>

`YOUR-NAME/persialgo`'yu marketplace olarak ekler ve **persialgo**'yu oradan kurarlar, tıpkı [Kur](#1-install-it-once) bölümündeki gibi. Terminalde tek satırdır: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Zaten PersiAlgo'ları varsa, önce **persialgo** marketplace'ini kaldırırlar, [Kapatmak](#turning-it-off) bölümündeki gibi (ya da terminalde `/plugin marketplace remove persialgo`). Senin marketplace'inin adı asılıyla aynıdır ve Claude Code zaten alınmış bir adla ikinci bir marketplace eklemez. Onu kaldırmak PersiAlgo'yu da kaldırır, ama projeleri `persi` klasörlerini korur; yani notları yerinde kalır. Sonradan asıl sürüme dönmek için aynısını `kuialek/persialgo` ile yaparlar.

Her değişikliğin yeni bir sürüm numarasına ihtiyacı vardır; yoksa senin sürümünü kuranlar onu almaz. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Başa dön</a></p>

---

## <a name="for-developers"></a>Geliştiriciler için

### <a name="layout"></a>Yapı
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Nasıl çalıştığı ve her değişikliğin ölçüldüğü kutup yıldızı: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Her turda Claude'a söylenenler: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Kendini geliştirmenin asla dokunamayacağı kurallar: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Bir klondan çalıştırmak
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` yalnızca tek bir oturum için geçerli bir terminal seçeneğidir. Masaüstü uygulamasında bunun yerine eklenti klasörünü `~/.claude/skills/` içine bağla: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Uygulamada da terminalde de her yeni oturumda `persialgo@skills-dir` olarak yüklenir. Her iki durumda da önce marketplace kopyasını kaldır: aynı ada sahip kurulu bir eklentinin önceliği vardır ve diğer kopya atlanır. Bir klonda `/persialgo:improve`, onaylanan önerileri bir CHANGELOG girdisi ve bir yama sürümü artışıyla commit'lere dönüştürür.

### <a name="tests"></a>Testler
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Sürüm yayınlamak
`plugin.json` bir sürüm belirler ve kurulu kopyaları o sürüme sabitler: bir değişiklik kullanıcılara ancak sürüm yükseldiğinde ulaşır. Üçüncü taraf marketplace'ler varsayılan olarak kendiliğinden güncellenmez, bu yüzden kullanıcılar kendileri günceller (uygulamanın Plugins ekranında ya da `claude plugin update persialgo@persialgo` ile), ardından `/reload-plugins` çalıştırır ya da yeniden başlatır.

### <a name="project-memory-layout"></a>Proje belleğinin yapısı
<details>
<summary><code>persi/</code> içindeki her dosyanın işi ve hangilerini git'in yok saydığı</summary>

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

### <a name="troubleshooting-technical"></a>Sorun giderme (teknik)
- v0.2'den beri PersiAlgo, Claude Code'un içinde bir mod olarak çalışır ve Node.js gerektirmez; bu yüzden "node not found" hatası ondan gelemez.
- Bir terminal oturumunda `/clear`'dan sonra `/context`, yeniden yüklenen belleğin ne kadar küçük olduğunu gösterir; `claude --debug` ise başarısız olan her PersiAlgo hook'unu günlüğe yazar.

### <a name="translations"></a>Çeviriler
Esas olan İngilizce README'dir. [`i18n/`](./) içindeki çeviriler onun bölümlerini birebir izler; komutları, dosya adlarını ve bağlantıları tam olarak oradaki gibi korur. Geride kalabilirler: farklılık olduğunda İngilizce doğrudur. Kendi dilinde bir hata mı buldun? Bir issue ya da pull request aç.

Her çevirinin durumu ve nasıl kontrol edilip güncelleneceği: [i18n/README.md](README.md).

### <a name="contributing"></a>Katkıda bulunmak
Bkz. [CONTRIBUTING.md](../CONTRIBUTING.md). Katkılar aynı lisansla kabul edilir, her pull request hangi sürtünmeyi giderdiğini belirtir, yeni davranış kutup yıldızına (önemli olan hiçbir şeyi kaybetme, önemsiz olan hiçbir şeyi yükleme) göre değerlendirilir ve hiçbir şey ona aykırı olamaz; issue'lar da herkese açık öneri listesidir.

## <a name="license"></a>Lisans
AGPL-3.0-or-later (GNU Affero Genel Kamu Lisansı, sürüm 3 veya sonraki herhangi bir sürüm). Bkz. [LICENSE](../LICENSE). 0.2.2'ye kadarki sürümler GPL-3.0-or-later ile yayımlandı ve o lisans altında kalmaya devam eder.

<p align="right"><a href="#readme-top">↑ Başa dön</a></p>
