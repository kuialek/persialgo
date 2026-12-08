<a name="readme-top"></a>

<div align="center">

<img src="../assets/banner.svg" alt="PersiAlgo" width="100%">

<h3>Claude hay quên. PersiAlgo đưa cho nó một cuốn sổ.</h3>

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fkuialek%2Fpersialgo%2Fmain%2Fplugins%2Fpersialgo%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=D97757)](../plugins/persialgo/CHANGELOG.md)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-4a4a4a)](../LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#try-it-in-5-minutes)
[![Memory: plain text files](https://img.shields.io/badge/memory-plain_text_files-5b7a5b)](#whats-in-the-persi-folder)
[![Translated for PersiAlgo 0.2.3](https://img.shields.io/badge/translated_for-PersiAlgo_0.2.3-D97757)](README.md)
[![Needs a native check](https://img.shields.io/badge/translation-needs_native_check-e3a008)](README.md)

<!-- LANGUAGES:START -->
🌐 [English](../README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Türkçe](README.tr.md) · [한국어](README.ko.md) · [Čeština](README.cs.md) · **Tiếng Việt** · [Українська](README.uk.md) · [Magyar](README.hu.md) · [Русский](README.ru.md) · [فارسی](README.fa.md) · [Hausa](README.ha.md) · [Kiswahili](README.sw.md) · [తెలుగు](README.te.md) · [मराठी](README.mr.md) · [Naijá](README.pcm.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [Bahasa Melayu](README.ms.md)
<!-- LANGUAGES:END -->

</div>

> [!NOTE]
> 🔍 **Cần người bản ngữ kiểm tra.** Chưa có người bản ngữ nào kiểm tra bản dịch này. Nếu thấy chỗ nào đọc không ổn, hãy mở một issue hoặc pull request.
>
> Bản dịch từ README tiếng Anh với sự hỗ trợ của AI. Các nút và thông báo trên màn hình được giữ nguyên tiếng Anh, đúng như bạn sẽ thấy. Bản tiếng Anh là bản gốc và có thể mới hơn. Dịch cho PersiAlgo 0.2.3.

Những cuộc trò chuyện dài với Claude trở nên chậm và rối, còn cuộc trò chuyện mới thì bắt đầu từ con số không. PersiAlgo giữ một cuốn sổ ngắn cho mỗi dự án, trong một thư mục trên máy tính của bạn: bạn đang làm gì, bạn đã quyết định gì, việc tiếp theo là gì. Mỗi cuộc trò chuyện mới đều bắt đầu bằng việc đọc nó. Nhờ vậy bạn có thể bắt đầu lại bao nhiêu lần tùy thích, và không bao giờ phải giải thích lại mọi thứ.

Mọi thứ trong PersiAlgo đều theo một quy tắc: **không đánh mất điều gì quan trọng, không nạp điều gì không cần.** Mỗi chữ Claude đọc đều tốn thời gian và token, và mỗi phút bạn dành để giải thích lại cũng vậy. PersiAlgo giữ công việc của bạn liền mạch từ cuộc trò chuyện này sang cuộc trò chuyện kế tiếp, và đồng bộ khi nhiều cuộc cùng mở, trong khi Claude đọc ít nhất có thể. ([Nó giúp bạn tiết kiệm gì](#what-it-saves-you))

Nó cũng nhận ra điều gì trục trặc và đề xuất cách tự cải thiện. Không có gì thay đổi nếu bạn chưa đồng ý.

> [!NOTE]
> Phiên bản 0.2, vẫn đang thử nghiệm. Hãy chờ đợi thay đổi.

**Bạn muốn bắt đầu từ đâu?**
- 👀 [Chỉ tò mò thôi: đây là gì?](#what-it-does)
- ⏱️ [Tôi muốn thử (khoảng 5 phút)](#try-it-in-5-minutes)
- 🗂️ [Tôi đang dùng nó cho dự án của mình](#everyday-use)
- 🍴 [Tôi muốn có phiên bản PersiAlgo của riêng mình](#make-it-yours)
- 🛠️ [Tôi là lập trình viên](#for-developers)

---

## <a name="what-it-does"></a>Nó làm gì

<table>
<tr>
<th width="50%">Không có PersiAlgo</th>
<th width="50%">Có PersiAlgo</th>
</tr>
<tr>
<td valign="top">Bạn làm việc với Claude về một thứ trong một tiếng. Cuộc trò chuyện dài ra, Claude bắt đầu mất mạch, và mỗi câu trả lời tốn kém hơn vì lần nào Claude cũng đọc lại cả cuộc trò chuyện. Bạn mở cuộc trò chuyện mới, và Claude chẳng biết bạn đang làm gì.</td>
<td valign="top">Trong lúc bạn làm, Claude giữ một bản tóm tắt một trang về tình hình hiện tại, kèm một cuốn nhật ký quyết định. Khi một việc xong, Claude nói <b>"↻ Good reset point"</b>. Bạn mở cuộc trò chuyện mới, và Claude tiếp tục từ chỗ bạn dừng lại, vì nó bắt đầu từ cuốn sổ chứ không phải từ cuộc trò chuyện cũ.</td>
</tr>
</table>

### <a name="how-it-works"></a>Cách hoạt động

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','secondaryColor':'#FBE3D8','tertiaryColor':'#F4EFE6','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    A["💬 Bạn trò chuyện với Claude"] --> B["📓 Claude cập nhật cuốn sổ<br/>trong lúc làm"]
    B --> C{"Xong việc, hay cuộc<br/>trò chuyện đã quá dài?"}
    C -- "chưa" --> A
    C -- "rồi" --> D["↻ Good reset point:<br/>bạn gõ /clear"]
    D --> E["✨ Cuộc trò chuyện mới đọc<br/>cuốn sổ và ba lượt trao đổi<br/>gần nhất của bạn"]
    E --> A
```

### <a name="what-it-saves-you"></a>Nó giúp bạn tiết kiệm gì
- **Giải thích lại.** Cuộc trò chuyện mới bắt đầu từ cuốn sổ, nên bạn không phải kể lại dự án, và Claude không phải mất mấy câu trả lời đầu để tìm hiểu mọi thứ đang ở đâu.
- **Cuộc trò chuyện phình to.** Claude đọc lại cả cuộc trò chuyện trước mỗi câu trả lời, nên cuộc trò chuyện dài mỗi lần một tốn hơn và rối hơn. PersiAlgo báo cho bạn khi nào nên bắt đầu lại, và không mất gì quan trọng khi bạn làm vậy.
- **Những gì bị nén mất.** Khi một cuộc trò chuyện đầy, Claude Code sẽ nén nó: tự viết bản tóm tắt những gì đã qua, và các chi tiết bạn cần có thể biến mất. Với PersiAlgo, bạn bắt đầu lại vào đúng lúc, và những gì được mang sang đều được ghi lại có chủ đích, ở nơi bạn có thể đọc và sửa. Nếu việc nén vẫn xảy ra, Claude sẽ đọc lại cuốn sổ cùng tin nhắn tiếp theo của bạn.
- **Đọc quá nhiều.** Claude bắt đầu từ vài tệp nhỏ và chỉ mở thứ khác khi câu hỏi của bạn cần đến. Nó tìm kiếm trong nhật ký thay vì đọc hết.
- **Các cuộc trò chuyện lệch nhau.** Nhiều cuộc trò chuyện mở trong cùng một dự án dùng chung một cuốn sổ, lần lượt cập nhật nó và thấy được công việc mới nhất của nhau, nên tất cả đều nắm cùng một tình hình.

Nó cân nhắc cả hai phía: đáng bỏ ra vài token nếu chúng giúp bạn khỏi giải thích lại, và không có gì được nạp "cho chắc".

### <a name="how-is-this-different-from-claudes-own-memory"></a>Nó khác gì bộ nhớ riêng của Claude?

Claude vốn đã nhớ một số thứ. PersiAlgo làm một việc khác, và chạy song song với những cái kia. Bạn không cần tắt gì cả.

|  | Bộ nhớ của ứng dụng Claude (Chat) | Bộ nhớ riêng của Claude Code | PersiAlgo |
|---|---|---|---|
| **Dành cho** | Trò chuyện trong ứng dụng Claude | Claude Code, trên mọi dự án của bạn | Claude Code, mỗi lần một dự án |
| **Lưu gì** | Các chủ đề về bạn: vai trò, sở thích, công việc đang làm | Các quy tắc bạn viết cho Claude (CLAUDE.md), và các ghi chú Claude giữ về bạn và dự án của bạn | Dự án này đang ở đâu ngay lúc này, các quyết định và lý do, điều gì trục trặc, và một nhật ký ghi nguyên văn mọi lượt trao đổi |
| **Lưu ở đâu** | Trong tài khoản Claude của bạn | CLAUDE.md nằm trong dự án của bạn. Ghi chú riêng của Claude nằm trong một thư mục ẩn ở thư mục chính của bạn | Một thư mục `persi` bên trong dự án, ngay cạnh công việc của bạn |
| **Cuộc trò chuyện mới bắt đầu với** | Những gì nó nhớ về bạn | Quy tắc của bạn và ghi chú của Claude | Trạng thái hiện tại của dự án, cùng ba lượt trao đổi gần nhất của bạn |
| **Báo khi nào nên bắt đầu lại** | ❌ Không | ❌ Không | ✅ Có |
| **Tự cải thiện** | ❌ Không | ❌ Không | ✅ Nó đề xuất thay đổi cho chính nó, và bạn duyệt từng cái |

Tóm lại: bộ nhớ của Claude là về **bạn**. PersiAlgo là về **dự án**: hôm nay nó đang ở đâu, điều gì đã được quyết định và việc tiếp theo là gì.

### <a name="and-how-is-it-different-from-other-memory-tools"></a>Còn nó khác gì các công cụ bộ nhớ khác?

Người ta đã nghĩ ra nhiều cách để cho trợ lý AI có bộ nhớ. Phần lớn thuộc một trong bốn loại.

<details>
<summary><b>So sánh bốn loại</b></summary>

| Loại | Ví dụ | Cách hoạt động | So với PersiAlgo |
|---|---|---|---|
| **Tệp quy tắc do bạn viết** | CLAUDE.md, AGENTS.md, quy tắc của Cursor | Một tệp văn bản chứa chỉ dẫn mà trợ lý đọc lúc bắt đầu | Rất hợp cho các quy tắc lâu dài như "always reply in British English". Nó không theo dõi công việc của bạn đang tới đâu, trừ khi bạn tự viết lại. PersiAlgo thêm một dòng vào CLAUDE.md và giữ phần thay đổi trong `persi` |
| **Tệp sổ tay bạn nhờ nó cập nhật** | Memory Bank của Cline | Vài tệp văn bản. Bạn nói "update memory bank" khi muốn làm mới chúng | Họ hàng gần nhất của PersiAlgo: các tệp thường mà bạn đọc được. Điểm khác: PersiAlgo tự cập nhật cuốn sổ trong lúc làm mà không cần nhờ, tự ghi nhật ký, và báo cho bạn khi nào nên bắt đầu lại |
| **Ghi chú trợ lý tự giữ** | Bộ nhớ tự động của Claude Code | Trợ lý tự quyết định lưu gì, trong một thư mục ẩn bên ngoài dự án của bạn | Không cần chăm sóc gì, nhưng khuất tầm mắt. Cuốn sổ của PersiAlgo nằm trong dự án, nơi bạn có thể xem, sửa và mang theo |
| **Cơ sở dữ liệu bộ nhớ** | Plugin claude-mem. Cho lập trình viên làm ứng dụng: Mem0, Zep, Letta | Ghi lại những gì xảy ra vào cơ sở dữ liệu và lấy lại các phần liên quan sau đó | Mạnh và tự động, nhưng bạn không thể cứ thế mở ra sửa một dòng, và một số cần phần mềm bổ sung chạy nền. PersiAlgo chỉ là các tệp văn bản thường, không hơn |

</details>

Điều làm PersiAlgo khác biệt là sự kết hợp: một cuốn sổ bạn đọc được, được cập nhật thay bạn, chỉ nạp những gì liên quan, báo khi nào nên bắt đầu lại, và tốt dần lên với sự đồng ý của bạn.

**Tôi có dùng chung với những cái khác được không?** Tệp quy tắc và bộ nhớ riêng của Claude: được, PersiAlgo được làm để chạy cạnh chúng. Nó bảo Claude giữ ghi chú dự án trong `persi` và các thông tin về bạn trong bộ nhớ riêng của Claude, nên không có gì bị lưu hai lần. Dùng thêm một plugin bộ nhớ khác cũng được, nhưng khi đó hai hệ thống cùng nạp ghi chú lúc bắt đầu mỗi cuộc trò chuyện, nghĩa là Claude phải đọc nhiều hơn và có thể cùng một ghi chú nằm ở hai nơi. Hãy thử từng cái một. <!-- Checked against official pages, December 2026: Cline Memory Bank docs, the claude-mem repository, agents.md. -->

### <a name="is-it-safe-what-does-it-cost"></a>Có an toàn không? Tốn bao nhiêu?
- 🔒 **Cuốn sổ của bạn ở lại trên máy tính của bạn.** Đó là các tệp văn bản thường trong thư mục dự án. Mở ra, đọc, sửa tùy ý.
- 📵 **PersiAlgo không bao giờ tự gửi gì đi đâu cả.** Thứ duy nhất có thể rời khỏi máy bạn là một ý tưởng cải tiến mà bạn chọn chia sẻ. Bạn thấy nguyên văn trước, và không có gì được gửi nếu bạn chưa đồng ý.
- 🆓 **Miễn phí và mã nguồn mở** (giấy phép AGPL). Bạn cần Claude Code, có trong các gói trả phí của Claude (Pro trở lên). Gói miễn phí không có.
- 🪶 **Nhẹ.** Đầu mỗi cuộc trò chuyện, Claude đọc tối đa 10.000 ký tự của cuốn sổ, khoảng ba trang. Ghi nhật ký không tốn gì, vì PersiAlgo tự viết mà không cần nhờ Claude.
- ↩️ **Dễ gỡ bỏ.** Xóa thư mục `persi` là dự án trở lại như cũ.

<p align="right"><a href="#readme-top">↑ Về đầu trang</a></p>

---

## <a name="try-it-in-5-minutes"></a>Thử trong 5 phút

### <a name="what-you-need"></a>Bạn cần gì
- **Ứng dụng Claude cho máy tính** trên Mac hoặc Windows ([tải về](https://claude.com/download)), đã đăng nhập.
- Một **gói Claude trả phí** (Pro trở lên). Claude Code không có trong gói miễn phí.
- Thẻ **Code** trong ứng dụng đó. Đó chính là Claude Code: phần của Claude làm việc với các tệp trong một thư mục trên máy bạn.

> [!NOTE]
> **Chỉ dùng trong Claude Code.** PersiAlgo là plugin của Claude Code, nên nó chạy trong thẻ Code của ứng dụng Claude cho máy tính và trong Claude Code ở terminal. Nó không chạy trong phần Chat của ứng dụng hay trên claude.ai, vì những nơi đó không chạy plugin của Claude Code.

### <a name="1-install-it-once"></a>1. Cài đặt (một lần)
1. Trong thẻ Code, bấm **+** cạnh ô nhập tin nhắn, rồi bấm **Plugins**.
2. Chọn **Add marketplace** và gõ `kuialek/persialgo`. (Marketplace là một danh sách plugin; danh sách này có PersiAlgo.)
3. Cài plugin **persialgo**.

> [!IMPORTANT]
> **Cài cho chính bạn.** Bấm thẳng **Install**, hoặc chọn **Install for me** trong menu của nó, để PersiAlgo có mặt trong mọi dự án của bạn. Hai lựa chọn còn lại, **Install for project (shared)** và **Install for project (personal)**, chỉ đặt PersiAlgo vào một thư mục, và thanh bật sẽ không bao giờ hiện ở nơi khác.

<!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): the Install button's menu lists "Install for me" (~/.claude/, all projects), "Install for project (shared)" (.claude/, shared through Git) and "Install for project (personal)" (.claude.local/, gitignored). Pressing Install itself installs for the user. -->

Bạn có thể bỏ qua plugin kia, **appbuildalgo**, lúc này ([nó là gì](#add-on-appbuildalgo)).

<details><summary>Dùng Claude Code trong terminal?</summary>

```
/plugin marketplace add kuialek/persialgo
/plugin install persialgo@persialgo
```
</details>

### <a name="2-make-a-practice-project"></a>2. Tạo một dự án tập dượt
Dự án chỉ là một thư mục. Tạo một thư mục trống, ví dụ `trip-planner` trong Documents. Rồi bắt đầu một phiên mới trong thẻ Code: bấm vào nút chọn thư mục dự án, cạnh nút chọn môi trường, và chọn thư mục của bạn. (Chọn ở đó, trong ứng dụng. Gõ đường dẫn thư mục vào terminal không mở được nó.) Chọn chính `trip-planner`, không phải Documents: [vì sao điều này quan trọng](#open-the-projects-own-folder).

### <a name="3-turn-persialgo-on"></a>3. Bật PersiAlgo
Một thanh phía trên ô nhập tin nhắn ghi **PersiAlgo isn't on in this project**. Bấm **Turn on**.

> [!TIP]
> **Nếu không có gì xảy ra:** gõ `/persialgo:init` rồi nhấn Enter. (Lỗi này có ở phiên bản 0.2.0 và đã được sửa trong 0.2.1.)

Claude hỏi bạn muốn bản **Lite** hay **Obsidian**. Hãy chọn Lite ([khác nhau thế nào?](#lite-or-obsidian)). Sau đó nó hỏi tối đa ba câu ngắn: dự án là gì, bạn đang làm gì, và điều gì nó không bao giờ được làm. Mỗi câu một dòng là đủ.

### <a name="4-watch-it-remember"></a>4. Xem nó ghi nhớ
1. Kể với Claude điều gì đó, ví dụ: *"Tôi định đi Lisbon bốn ngày vào tháng Năm. Ngân sách €800. Tôi không thích bảo tàng."* Trò chuyện về nó một lúc.
2. Gõ `/clear` rồi nhấn Enter. Thao tác này bắt đầu một cuộc trò chuyện mới: cuộc cũ biến khỏi tầm nhìn của Claude.
3. Hỏi: *"Mình đang nói tới đâu rồi nhỉ?"*

Claude trả lời từ cuốn sổ: Lisbon, tháng Năm, €800, không bảo tàng. Đó là PersiAlgo đang làm việc. 🎉

### <a name="what-youll-see"></a>Những gì bạn sẽ thấy

<!-- SCREENSHOT: the Turn on bar, the status line, a reply ending in "Good reset point" -->

| Ở đâu | Nội dung | Ý nghĩa |
|---|---|---|
| Phía trên ô nhập tin nhắn | **PersiAlgo isn't on in this project** với hai nút, **Turn on** và **Not in this project** | PersiAlgo đã được cài nhưng chưa bật trong thư mục này |
| Phía trên ô nhập tin nhắn, trước tin nhắn đầu tiên của bạn | **PersiAlgo · 2 recent conversations here. Load at start:** với **Standard**, **All recent** và **None** | Bạn có các cuộc trò chuyện khác trong dự án này. Standard nạp một danh sách ngắn các cuộc đó (và, sau `/clear`, phần cuối của cuộc bạn vừa xóa); All recent nạp các lượt trao đổi mới nhất của chúng; None không nạp gì. Nếu bạn bỏ qua, Standard sẽ được áp dụng |
| Phía dưới ô nhập tin nhắn | **PersiAlgo on · 3 since reset · 18% full** | Đang bật. Số thứ nhất đếm số lượt trao đổi kể từ lần cuối bạn bắt đầu lại; số thứ hai cho biết cuộc trò chuyện này đã đầy bao nhiêu |
| Cuối một câu trả lời | **↻ Good reset point: type /clear.** | Thời điểm tốt để bắt đầu cuộc trò chuyện mới |
| Cuối một câu trả lời | **PersiAlgo proposal: … Approve?** | Claude có ý tưởng để cải thiện chính PersiAlgo. Trả lời có hoặc không |
| Trong thư mục dự án | Một thư mục **persi** mới | Cuốn sổ ([bên trong có gì](#whats-in-the-persi-folder)) |

<p align="right"><a href="#readme-top">↑ Về đầu trang</a></p>

---

## <a name="everyday-use"></a>Dùng hằng ngày

### <a name="the-rhythm"></a>Nhịp làm việc
1. **Mở thư mục dự án của bạn** trong thẻ Code và trò chuyện như thường.
2. **Khi Claude nói ↻ Good reset point, hãy gõ `/clear`.** Claude nói vậy khi một việc đã xong, khi bạn đổi chủ đề, hoặc khi cuộc trò chuyện đã dài (PersiAlgo nhắc nó sau 12 lượt trao đổi, hoặc khi cuộc trò chuyện đầy một nửa). Không có gì quan trọng bị mất.
3. **Quay lại bất cứ lúc nào,** ngày mai hay tháng sau, và hỏi *"Mình đang nói tới đâu rồi nhỉ?"*

Mỗi dự án một thư mục. Mỗi thư mục có cuốn sổ riêng.

### <a name="open-the-projects-own-folder"></a>Mở đúng thư mục của dự án
PersiAlgo làm việc trong thư mục mà phiên của bạn được mở, và đặt cuốn sổ (`persi`) ngay bên trong đó. Vì vậy hãy luôn mở đúng thư mục của dự án, ví dụ `~/Documents/trip-planner`:

```
~/Documents/              ✗ không phải thư mục bên trên
└── trip-planner/         ✓ mở thư mục này
    ├── persi/            ← cuốn sổ nằm ở đây
    └── photos/           ✗ không phải thư mục bên trong
```

- **Không phải thư mục bên trên** (`~/Documents`). PersiAlgo sẽ giữ một cuốn sổ cho mọi thứ trong Documents, trộn lẫn các dự án của bạn, và không thấy cuốn sổ bên trong `trip-planner`.
- **Không phải thư mục bên trong** (`~/Documents/trip-planner/photos`). PersiAlgo tìm cuốn sổ trong `photos`, không thấy, rồi đề nghị bật ở đó, như vậy sẽ tạo ra cuốn sổ thứ hai. Nếu bạn thấy **PersiAlgo isn't on in this project** ở một thư mục mà bạn biết là đã bật, có lẽ bạn đã mở nhầm thư mục.

Bạn có thể mở nhiều cuộc trò chuyện cùng lúc trong một dự án. Mỗi cuộc giữ nhật ký và bộ đếm riêng, và chúng dùng chung cuốn sổ: lần lượt sửa `state.md`, và Claude được báo khi một cuộc trò chuyện khác đã sửa nó.

### <a name="commands"></a>Lệnh
Bạn không cần nhớ chúng. Ngoài `/clear` và `/persialgo:scout`, bạn cũng có thể nói bằng lời thường, như *"bật PersiAlgo ở đây"* hoặc *"gửi ý tưởng đó tới dự án PersiAlgo"*.

| Gõ cái này | Nó làm gì | Khi nào dùng | Ai có thể bắt đầu |
|---|---|---|---|
| Nút **Turn on**, hoặc `/persialgo:init` | Tạo cuốn sổ `persi` trong thư mục này và hỏi vài câu để điền vào | Một lần cho mỗi dự án | Bạn, hoặc Claude khi bạn nhờ |
| Nút **Not in this project** | Ẩn vĩnh viễn thanh bật trong thư mục này | Cho những thư mục không cần cuốn sổ. Sau này bạn vẫn có thể gõ `/persialgo:init` ở đó | Bạn |
| `/clear` | Bắt đầu cuộc trò chuyện mới. Cuốn sổ vẫn còn | Khi Claude nói ↻ Good reset point, hoặc khi bạn chuyển sang việc khác | **Chỉ bạn** |
| `/persialgo:improve` | Biến những điều trục trặc thành đề xuất cải thiện PersiAlgo, hoặc thực hiện một đề xuất bạn đã duyệt | Sau khi bạn đồng ý một **PersiAlgo proposal**, hoặc thỉnh thoảng để xem lại điều gì trục trặc | Bạn, hoặc Claude khi bạn đồng ý |
| `/persialgo:share` | Gửi một ý tưởng cải tiến tới dự án PersiAlgo trên GitHub, sau khi kiểm tra quyền riêng tư và bạn đồng ý ([chi tiết](#2-share-ideas-back)) | Khi bạn muốn PersiAlgo của mọi người cũng tốt hơn | Bạn, hoặc Claude khi bạn đồng ý |
| `/persialgo:scout` | Tìm trên web những gì mới trong các công cụ AI và bàn với bạn cách PersiAlgo có thể tận dụng. Nó chỉ gợi ý; không bao giờ thay đổi gì | Thỉnh thoảng, chẳng hạn mỗi tháng một lần | **Chỉ bạn**: tự gõ lấy |
| `/appbuildalgo:build` *thứ cần làm* | Làm một tính năng từng bước một, có kiểm tra dọc đường ([tiện ích bổ sung](#add-on-appbuildalgo)) | Những việc xây dựng lớn hơn, nếu bạn đã cài tiện ích bổ sung | Bạn, hoặc Claude khi bạn nhờ |

### <a name="whats-in-the-persi-folder"></a>Trong thư mục persi có gì
| Tệp | Nó là gì | Bạn có sửa được không? |
|---|---|---|
| `state.md` | Một trang: dự án là gì, chuyện gì đang diễn ra, việc tiếp theo, câu hỏi còn mở, những điều cần tránh. Claude cập nhật nó khi công việc tiến triển | Có. Nếu có gì sai, hãy sửa, hoặc báo cho Claude |
| `CONTEXT-MAP.md` | Biển chỉ đường cho Claude: "khi nói về X, hãy xem Y". Claude chỉ mở một tệp khi biển chỉ đường của nó khớp, nên không phải lần nào cũng đọc hết mọi thứ | Có. Hoặc nói *"thêm biển chỉ đường: khi nói về ngân sách, hãy xem budget.md"* |
| `decisions.md` | Nhật ký các quyết định và lý do. Chỉ được thêm vào | Thêm nếu muốn; đừng viết lại các dòng cũ |
| `friction-log.md` | Những điều trục trặc, chẳng hạn Claude hiểu sai hay làm lại việc. PersiAlgo học từ đó | Thêm nếu muốn |
| `thread.md` | Ba lượt trao đổi mới nhất trong các cuộc trò chuyện của bạn ở đây, được ghi tự động | Cứ để đó: PersiAlgo tự viết |
| `log/` | Nhật ký ghi nguyên văn mọi lượt trao đổi, mỗi cuộc trò chuyện mỗi ngày một tệp | Cứ để đó: PersiAlgo tự viết |
| `settings.json` | PersiAlgo nạp bao nhiêu lúc bắt đầu mỗi cuộc trò chuyện (`limits`, tính bằng ký tự, từ 500 đến 30.000), và nạp gì từ các cuộc trò chuyện khác của bạn (`recentAtStart`: `auto`, `all` hoặc `none`). Giới hạn càng cao thì mỗi cuộc trò chuyện càng tốn nhiều token | Có. Các dự án bắt đầu trước 0.2.2 chưa có tệp này: hãy chép từ mẫu, hoặc nhờ Claude |
| `PRIVATE.md` | Tùy chọn. Nếu có tệp này, PersiAlgo không bao giờ đề nghị chia sẻ gì từ dự án này | Tạo hoặc xóa nó |
| `OBSIDIAN.md` | Tùy chọn. Bật bản Obsidian | Tạo hoặc xóa nó |

### <a name="lite-or-obsidian"></a>Lite hay Obsidian?
- **Lite** (mặc định): các tệp văn bản thường. Mở được bằng mọi ứng dụng, và GitHub hiển thị chúng đẹp mắt.
- **Obsidian**: cùng các tệp đó, thêm một sơ đồ tư duy các biển chỉ đường của bạn (`persi/map.canvas`) cho ứng dụng ghi chú [Obsidian](https://obsidian.md). PersiAlgo vẽ lại nó sau mỗi câu trả lời. Để chuyển đổi, hãy thêm hoặc xóa `persi/OBSIDIAN.md`.

Cả hai bản dùng chung một cuốn sổ, nên mỗi cải tiến đều có ích cho cả hai.

### <a name="private-projects"></a>Dự án riêng tư
- Bản thân PersiAlgo không bao giờ gửi cuốn sổ của bạn đi đâu.
- Nếu dự án của bạn nằm trong git và bạn push nó lên đâu đó, `state.md`, `decisions.md` và các trang khác của cuốn sổ sẽ đi theo, vì chúng là một phần của dự án. Nhật ký nguyên văn (`log/`, `thread.md`) mặc định ở lại trên máy bạn.
- Không bao giờ muốn bị hỏi về việc chia sẻ từ một dự án? Trả lời **Never from this project** khi được hỏi, hoặc tạo `persi/PRIVATE.md`.

### <a name="add-on-appbuildalgo"></a>Tiện ích bổ sung: appBuildAlgo
Để làm ứng dụng hoặc viết mã. Bạn mô tả điều mình muốn, và bốn người trợ giúp thay phiên nhau:

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#F4EFE6','primaryTextColor':'#1E1C1A','primaryBorderColor':'#D97757','lineColor':'#D97757','edgeLabelBackground':'#F4EFE6','fontFamily':'ui-sans-serif, -apple-system, Segoe UI, Helvetica, Arial, sans-serif'}}}%%
flowchart LR
    C["🧐 Người phản biện<br/>kiểm tra kế hoạch,<br/>hỏi bạn điều chưa rõ"] --> B["🔨 Người xây dựng<br/>làm ra nó"]
    B --> V["🧪 Người kiểm thử<br/>thử nó"]
    V -- "không đạt (tối đa 3 vòng)" --> B
    V -- "đạt" --> D["📝 Người ghi chép<br/>viết lại những gì đã làm"]
```

Trước các bước rủi ro, nó hỏi bạn, dựa vào một danh sách bạn kiểm soát trong `persi/APPROVALS.md`. Nó cần PersiAlgo đã bật trong dự án. Cài **appbuildalgo** từ cùng marketplace, rồi gõ `/appbuildalgo:build` và nói bạn muốn làm gì.

### <a name="turning-it-off"></a>Tắt nó đi
- **Trong một dự án:** xóa hoặc đổi tên thư mục `persi`. PersiAlgo cũng đã thêm một dòng vào `CLAUDE.md` trỏ tới cuốn sổ; bạn cũng có thể xóa dòng đó.
- **Ở mọi nơi:** bấm **+** → **Plugins** → **Manage plugins**, tìm persialgo và gỡ nó. Ứng dụng hỏi **Remove plugin?** trước khi gỡ bất cứ thứ gì. Gỡ marketplace **persialgo** cũng làm điều tương tự trong một bước, vì gỡ một marketplace cũng gỡ các plugin của nó. Trong terminal: `claude plugin uninstall persialgo@persialgo`. <!-- Checked 2026-12-08 against the Claude app's own text (app 18.35363.2): "Manage plugins", "Remove plugin?", "{name} will be uninstalled from this computer. You can add it again from this marketplace.", and "Removing one also uninstalls its plugins." -->

### <a name="if-something-seems-off"></a>Nếu có gì đó không ổn
- **Bấm Turn on không có tác dụng:** gõ `/persialgo:init` rồi nhấn Enter. Cập nhật PersiAlgo lên 0.2.1 trở lên sẽ sửa nút này.
- **Không thấy dòng "PersiAlgo on" dưới ô nhập tin nhắn:** dòng đó chỉ hiện trong các thư mục đã bật PersiAlgo. Gõ `/clear` và xem lại sau câu trả lời tiếp theo của Claude.
- **PersiAlgo không hiện trong các dự án khác của tôi:** có lẽ nó chỉ được cài cho một dự án. Gỡ nó ra, rồi cài lại bằng **Install** hoặc **Install for me**.
- **Claude có vẻ đã quên điều gì đó:** hỏi *"persi/state.md ghi gì?"* Nếu Claude trả lời mà không mở tệp, PersiAlgo vẫn đang chạy và trang đó chỉ là chưa cập nhật. Nói *"cập nhật state.md theo tình hình hiện tại"*.
- **Vẫn bế tắc?** Hỏi Claude *"PersiAlgo có được nạp trong cuộc trò chuyện này không?"* Nó có thể thấy cuốn sổ của PersiAlgo đã tới hay chưa.

<p align="right"><a href="#readme-top">↑ Về đầu trang</a></p>

---

## <a name="make-it-yours"></a>Biến nó thành của bạn

Có ba bước, và bạn có thể dừng ở bất kỳ bước nào.

### <a name="1-shape-it-as-you-go-no-setup"></a>1. Định hình nó trong lúc dùng (không cần thiết lập)
- **Trả lời các đề xuất.** Mỗi **PersiAlgo proposal: … Approve?** đều xuất phát từ điều gì đó đã trục trặc với bạn. Nếu bạn đồng ý, Claude chạy `/persialgo:improve`. Bản PersiAlgo đã cài sẽ bị thay thế mỗi lần cập nhật, nên nó không tự thay đổi được. Thay vào đó, Claude đề nghị gửi ý tưởng tới dự án (bước 2). Khi bạn đã có bản sao riêng (bước 3), một lần đồng ý sẽ thay đổi trực tiếp bản sao của bạn.
- **Thêm biển chỉ đường** vào `CONTEXT-MAP.md` cho những tệp bạn hay quay lại.
- **Thỉnh thoảng chạy `/persialgo:scout`** để nghe những gì mới trong các công cụ AI có thể giúp ích.

### <a name="2-share-ideas-back"></a>2. Chia sẻ ý tưởng ngược lại
Khi bạn duyệt một đề xuất, PersiAlgo có thể gửi nó tới dự án dưới dạng một ý tưởng công khai (một "issue" trên GitHub) mà ai cũng đọc được. Nhờ vậy mọi bản sao đều góp phần cải thiện PersiAlgo.
- Claude hỏi trước, và cho bạn xem nguyên văn trước khi gửi bất cứ thứ gì. Mỗi lần đồng ý chỉ áp dụng cho một ý tưởng.
- Nội dung chỉ mô tả vấn đề một cách chung chung. Một bước kiểm tra có sẵn sẽ phát hiện đường dẫn tệp, tên dự án và tên người, địa chỉ email, liên kết và khóa, rồi loại bỏ chúng trước khi hỏi bạn.
- Bạn là người gửi: Claude đưa bạn đường dẫn tới một trang GitHub đã điền sẵn, và không có gì được gửi cho tới khi bạn bấm **Submit**. Bạn cần một tài khoản GitHub miễn phí. (Nếu bạn dùng công cụ dòng lệnh của GitHub, Claude có thể gửi giúp bạn sau khi bạn đồng ý.)

### <a name="3-get-your-own-copy"></a>3. Có bản sao riêng
Có bản sao riêng nghĩa là một lần đồng ý với đề xuất sẽ thay đổi PersiAlgo của bạn ngay lập tức, bạn quyết định cái gì được đưa vào, và bạn có thể chia sẻ phiên bản của mình với người khác.

**Vì sao cần bản sao trên máy, không chỉ trên GitHub:** khi bạn cài một plugin, ứng dụng giữ bản sao riêng của nó và thay thế mỗi lần cập nhật, nên PersiAlgo không thể thay đổi bản sao đó. Để tự cải thiện, PersiAlgo cần một bản sao mà ứng dụng nạp thẳng từ một thư mục của bạn. Bản fork của bạn trên GitHub là nơi bản sao đó được sao lưu và chia sẻ.

> [!NOTE]
> **Giấy phép nói đơn giản:** bạn được dùng PersiAlgo, sửa nó và chia sẻ nó. Nếu bạn chia sẻ một phiên bản đã sửa, hãy chia sẻ theo cùng giấy phép (AGPL-3.0-or-later), kèm mã nguồn. Nếu bạn chạy một phiên bản đã sửa cho người khác qua mạng, ví dụ bên trong một dịch vụ trực tuyến, hãy cung cấp mã nguồn cho họ nữa.

**Bạn sẽ cần** một tài khoản GitHub miễn phí.

1. **Tạo bản sao của bạn trên GitHub.** Mở [github.com/kuialek/persialgo](https://github.com/kuialek/persialgo) và bấm **Fork**. Giờ bạn đã có `github.com/YOUR-NAME/persialgo`.
2. **Để Claude thiết lập.** Mở thẻ Code ở bất kỳ thư mục nào và nói:
   > *Tôi đã fork PersiAlgo về github.com/YOUR-NAME/persialgo. Hãy tải nó về một thư mục tên persialgo trong thư mục chính của tôi, và thiết lập để ứng dụng Claude nạp bản sao của tôi thay cho bản đã cài. Giải thích từng bước trước khi làm.*

   Claude sẽ tải bản sao của bạn và liên kết thư mục plugin của nó vào `~/.claude/skills/`, nơi ứng dụng lấy các plugin cá nhân ở mỗi phiên mới. Nó cũng sẽ gỡ bản PersiAlgo đã cài: khi bản đó còn được cài, nó được ưu tiên và bản sao của bạn bị bỏ qua. <!-- Tested 2026-12-07: a symlink ~/.claude/skills/persialgo → <clone>/plugins/persialgo loads as persialgo@skills-dir in the desktop app (Claude Code 2.1.335) and the terminal (2.1.337). Bar, setup and recorder ran from the clone, uncommitted edits included. -->
3. **Kiểm tra xem đã được chưa.** Bắt đầu cuộc trò chuyện mới và hỏi *"Bản PersiAlgo nào đang được nạp?"* Claude có thể thấy thư mục mà nó được nạp từ đó. Thay đổi trong bản sao của bạn có hiệu lực từ cuộc trò chuyện mới tiếp theo.

**Từ đó trở đi:**
- Khi bạn đồng ý một đề xuất, Claude thay đổi bản sao của bạn và lưu lại thành một bước có thể hoàn tác. Cuộc trò chuyện tiếp theo dùng phiên bản mới.
- Để giữ thay đổi trên GitHub, hãy nói *"push các thay đổi PersiAlgo của tôi lên fork của tôi"*.
- Để đề xuất một thay đổi cho dự án gốc, hãy nói *"mở một pull request cho thay đổi đó"*. Các quy tắc quyền riêng tư như khi chia sẻ vẫn áp dụng.
- Để lấy bản mới nhất từ bản gốc, hãy nói *"lấy các thay đổi mới nhất từ kuialek/persialgo và cho tôi biết có gì thay đổi"*.

<details>
<summary><b>Chia sẻ phiên bản của bạn với người khác</b></summary>

Họ thêm `YOUR-NAME/persialgo` làm marketplace và cài **persialgo** từ đó, y như ở [Cài đặt](#1-install-it-once). Trong terminal chỉ cần một dòng: `/plugin install persialgo --marketplace YOUR-NAME/persialgo`.

Nếu họ đã có PersiAlgo, trước tiên họ gỡ marketplace **persialgo**, như ở [Tắt nó đi](#turning-it-off) (hoặc `/plugin marketplace remove persialgo` trong terminal). Marketplace của bạn trùng tên với bản gốc, và Claude Code không thêm marketplace thứ hai dưới một cái tên đã có. Gỡ nó sẽ gỡ PersiAlgo, nhưng các dự án của họ vẫn giữ thư mục `persi`, nên ghi chú vẫn còn. Để quay lại bản gốc sau này, họ làm tương tự với `kuialek/persialgo`.

Mỗi thay đổi cần một số phiên bản mới, nếu không những người đã cài phiên bản của bạn sẽ không nhận được. <!-- Tested 2026-12-08 with Claude Code 2.1.337 in throwaway configs, with persialgo added from kuialek/persialgo and installed: adding a marketplace named "persialgo" from another git address is refused ("its source doesn't match its extraKnownMarketplaces entry in user or managed settings"), and so is `plugin install persialgo --marketplace <other source>` ("already added from a different source … remove that marketplace first"). Only a local folder can take the name over, which is what an earlier test used; after that, adding kuialek/persialgo again is refused too. Removing the marketplace (it uninstalls persialgo@persialgo), then `plugin install persialgo --marketplace <source>`, worked both ways. On a fresh setup the one line adds the marketplace and installs at user scope; run again, it reports both as already done. kuialek/persialgo had no forks yet, so a second git address for the same repo stood in for one. The app's Claude Code (2.1.335) has the same --marketplace form and the same check. Not tried through the app's Add marketplace. -->

</details>

<p align="right"><a href="#readme-top">↑ Về đầu trang</a></p>

---

## <a name="for-developers"></a>Dành cho lập trình viên

### <a name="layout"></a>Bố cục
```
.claude-plugin/marketplace.json   the marketplace: lists both plugins
plugins/persialgo/                the core plugin (a Claude Code mod: hooks/register.tsx)
plugins/appbuildalgo/             the build pipeline add-on
```
Cách hoạt động, và ngôi sao Bắc Đẩu dùng để đánh giá mọi thay đổi: [ARCHITECTURE.md](../plugins/persialgo/ARCHITECTURE.md). Những gì được nói với Claude ở mỗi lượt: [PROTOCOL.md](../plugins/persialgo/PROTOCOL.md). Những quy tắc mà việc tự cải thiện không bao giờ được động tới: [SAFETY.md](../plugins/persialgo/SAFETY.md).

### <a name="run-from-a-clone"></a>Chạy từ bản clone
```bash
claude --plugin-dir <clone>/plugins/persialgo --plugin-dir <clone>/plugins/appbuildalgo
```
`--plugin-dir` là cờ terminal chỉ dùng cho một phiên. Trong ứng dụng máy tính, thay vào đó hãy liên kết thư mục plugin vào `~/.claude/skills/`: `ln -s <clone>/plugins/persialgo ~/.claude/skills/persialgo`. Nó được nạp dưới tên `persialgo@skills-dir` ở mỗi phiên mới, cả trong ứng dụng lẫn terminal. Cách nào cũng vậy, hãy gỡ bản sao từ marketplace trước: plugin đã cài có cùng tên sẽ được ưu tiên, và bản kia bị bỏ qua. Trong một bản clone, `/persialgo:improve` biến các đề xuất đã duyệt thành commit, kèm một mục CHANGELOG và tăng số phiên bản vá.

### <a name="tests"></a>Kiểm thử
```bash
claude plugin test plugins/persialgo
```

### <a name="releasing"></a>Phát hành
`plugin.json` đặt một phiên bản và ghim các bản đã cài vào phiên bản đó: một thay đổi chỉ đến được người dùng khi số phiên bản tăng lên. Marketplace của bên thứ ba mặc định không tự cập nhật, nên người dùng tự cập nhật (trong màn hình Plugins của ứng dụng, hoặc `claude plugin update persialgo@persialgo`), rồi chạy `/reload-plugins` hoặc khởi động lại.

### <a name="project-memory-layout"></a>Bố cục bộ nhớ dự án
<details>
<summary>Mỗi tệp trong <code>persi/</code> làm gì, và tệp nào bị git bỏ qua</summary>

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

### <a name="troubleshooting-technical"></a>Khắc phục sự cố (kỹ thuật)
- Từ v0.2, PersiAlgo chạy bên trong Claude Code dưới dạng mod và không cần Node.js, nên lỗi "node not found" không thể đến từ nó.
- Trong một phiên terminal, `/context` sau `/clear` cho thấy bộ nhớ được nạp lại nhỏ thế nào, và `claude --debug` ghi lại mọi hook của PersiAlgo bị lỗi.

### <a name="translations"></a>Bản dịch
README tiếng Anh là bản gốc. Các bản dịch trong [`i18n/`](./) đi theo từng phần của nó, và giữ nguyên lệnh, tên tệp và liên kết y như ở đó. Chúng có thể chậm hơn: khi có chỗ khác nhau, bản tiếng Anh là đúng. Bạn thấy lỗi trong ngôn ngữ của mình? Hãy mở một issue hoặc pull request.

Tình trạng của từng bản dịch, và cách kiểm tra hoặc cập nhật: [i18n/README.md](README.md).

### <a name="contributing"></a>Đóng góp
Xem [CONTRIBUTING.md](../CONTRIBUTING.md). Đóng góp được nhận theo cùng giấy phép, mỗi pull request nêu rõ điểm vướng nó giải quyết, hành vi mới được đánh giá theo ngôi sao Bắc Đẩu (không đánh mất điều gì quan trọng, không nạp điều gì không cần), không gì được đi ngược lại nó, và các issue là danh sách đề xuất công khai.

## <a name="license"></a>Giấy phép
AGPL-3.0-or-later (Giấy phép Công cộng GNU Affero, phiên bản 3 hoặc bất kỳ phiên bản nào sau đó). Xem [LICENSE](../LICENSE). Các phiên bản đến 0.2.2 được phát hành theo GPL-3.0-or-later, và vẫn theo giấy phép đó.

<p align="right"><a href="#readme-top">↑ Về đầu trang</a></p>
