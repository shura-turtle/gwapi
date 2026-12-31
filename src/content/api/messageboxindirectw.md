---
name: MessageBoxIndirectW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  MessageBoxW ရဲ့ အသေးစိတ်ပုံစံ — ကိုယ့် icon၊ Help ခလုတ်၊ ဘာသာစကား စတာတွေ struct နဲ့ သတ်မှတ်လို့ရတယ်။
why_use: >-
  ပုံမှန် MessageBoxW နဲ့ မလုံလောက်ရင်။ <b>ကိုယ့် icon သုံးချင်တာ၊ Help ခလုတ်နဲ့ callback လိုတာမျိုး</b> မှာ သုံးတယ်။
related: [MessageBoxW, DialogBoxParamW]
pitfalls:
  - "Struct ရဲ့ `cbSize` ကို `sizeof(MSGBOXPARAMSW)` နဲ့ အရင် ဖြည့်ထားရတယ် — မေ့ရင် ကျတယ်။"
  - "`MB_USERICON` သုံးရင် `lpszIcon` မှာ icon resource နာမည် ပေးရတယ်။"
keywords: [message box အသေးစိတ်, MSGBOXPARAMS, ကိုယ့် icon]
last_updated: "2026-12-31"
---

## Prototype

```c
int MessageBoxIndirectW(
  const MSGBOXPARAMSW* lpmbp
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpmbp | <span class="sal sal-in">[in]</span> | const MSGBOXPARAMSW* | Box ရဲ့ အသေးစိတ် အကုန်ပါတဲ့ struct ရဲ့ လိပ်စာ |

## Values

**[dwStyle (MB_*), Return value Values →](/gwapi/api/messageboxindirectw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `const MSGBOXPARAMSW*` | `MSGBOXPARAMSW` struct ရဲ့ လိပ်စာ — box ရဲ့ အသေးစိတ် အကုန် ဒီထဲမှာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

နှိပ်လိုက်တဲ့ ခလုတ် ID (`IDOK`၊ `IDYES` စသဖြင့်)။ ကျရင် 0။

## Example

```c
MSGBOXPARAMSW mb = { sizeof(mb) };
mb.hwndOwner = hwnd;
mb.lpszText = L"Save changes?";
mb.lpszCaption = L"Confirm";
mb.dwStyle = MB_YESNO | MB_ICONQUESTION;
int r = MessageBoxIndirectW(&mb);
```
