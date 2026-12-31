---
name: OpenClipboard
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Clipboard ကို ကိုယ်သုံးဖို့ ဖွင့်တာ။ Copy/Paste မလုပ်ခင် အရင် ဖွင့်ရတယ်။
why_use: >-
  Clipboard က တစ်ခါမှာ program တစ်ခုပဲ ကိုင်လို့ရတယ်။ <b>ဖွင့် → သုံး → CloseClipboard နဲ့ ပိတ်</b> ဆိုတဲ့ အဆင့်နဲ့ သွားရတယ်။
related: [CloseClipboard, EmptyClipboard, SetClipboardData, GetClipboardData]
pitfalls:
  - "တခြား program က ကိုင်ထားရင် ကျတယ် — ခဏစောင့်ပြီး ပြန်ကြိုးစားရတတ်တယ်။"
  - "ဖွင့်ပြီးရင် ပိတ်ဖို့ မမေ့နဲ့ — မပိတ်ရင် တခြား program တွေ copy/paste မရတော့ဘူး။"
keywords: [clipboard ဖွင့်, copy paste စ]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL OpenClipboard(
  HWND hWndNewOwner
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWndNewOwner | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Clipboard ပိုင်ရှင်ဖြစ်မယ့် ကိုယ့် window။ `NULL` လည်း ရပေမယ့် window ပေးတာ ပိုကောင်းတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_DRAWCLIPBOARD` | `0x0308` | Clipboard ပြောင်းရင် viewer တွေ ရမယ့် message (ခေတ်ဟောင်း) |
| `WM_CLIPBOARDUPDATE` | `0x031D` | Clipboard ပြောင်းရင် ရမယ့် message (အသစ်) |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWndNewOwner`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
if (OpenClipboard(hwnd)) {
    /* copy/paste လုပ် */
    CloseClipboard();
}
```


## Malicious usage

**Attacker view** — **Technique — Clipboard theft (MITRE ATT&CK T1115).** Malware က clipboard ကို ခဏခဏ ဖွင့်ဖတ်ပြီး password၊ crypto wallet address တွေကို ခိုးတတ်တယ်။ ပိုဆိုးတာက wallet address ကို တိုက်ခိုက်သူရဲ့ address နဲ့ တိတ်တိတ်လဲပစ်တာပဲ (clipper malware) — user က paste လုပ်ရင် ပိုက်ဆံက တိုက်ခိုက်သူဆီ ရောက်သွားတယ်။

**Defender view** — မသိတဲ့ process က clipboard ကို စက္ကန့်တိုင်း ဖွင့်နေတာ၊ ဒါမှမဟုတ် user copy မလုပ်ဘဲ clipboard ပြောင်းနေတာ သံသယရှိစရာပါ။

Defense — Paste လုပ်ပြီးရင် address/တန်ဖိုးကို သေချာ ပြန်စစ်ပါ။ Password manager က clipboard ကို အလိုအလျောက် ရှင်းပေးတဲ့ feature ကို ဖွင့်ထားပါ။
