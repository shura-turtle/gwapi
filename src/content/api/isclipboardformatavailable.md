---
name: IsClipboardFormatAvailable
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Clipboard ထဲမှာ လိုချင်တဲ့ format (စာသား၊ ပုံ) ရှိလား စစ်တာ။ Paste ခလုတ် ဖွင့်/ပိတ်ဖို့ သုံးတယ်။
why_use: >-
  Paste လုပ်လို့ ရမရ အရင် သိချင်ရင်။ <b>Clipboard ဖွင့်စရာ မလိုဘဲ</b> စစ်လို့ရတယ်။
related: [GetClipboardData, OpenClipboard, RegisterClipboardFormatW]
pitfalls:
  - "စစ်ပြီးမှ ဖတ်တဲ့အချိန်မှာ clipboard ပြောင်းသွားနိုင်တယ် — GetClipboardData က `NULL` ပြန်နိုင်တာကို ကိုင်တွယ်ထား။"
keywords: [paste ရလား, clipboard format စစ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL IsClipboardFormatAvailable(
  UINT format
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| format | <span class="sal sal-in">[in]</span> | UINT | စစ်မယ့် format။ `CF_UNICODETEXT` စသဖြင့် |

## Values

**[format (CF_*) Values →](/gwapi/api/isclipboardformatavailable/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အဲဒီ format ရှိရင် သုညမဟုတ်တာ၊ မရှိရင် 0။

## Example

```c
EnableWindow(pasteBtn,
             IsClipboardFormatAvailable(CF_UNICODETEXT));
```
