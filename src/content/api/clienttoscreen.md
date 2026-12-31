---
name: ClientToScreen
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window အတွင်းပိုင်း (client area) က အမှတ်တစ်ခုကို screen တစ်ခုလုံးရဲ့ အမှတ်အဖြစ် ပြောင်းပေးတာ။
why_use: >-
  Popup menu ကို ခလုတ်နားမှာ ပြချင်ရင် screen နေရာ လိုတယ်။ <b>Client နေရာကို screen နေရာ ပြောင်းဖို့</b> ဒါကို သုံးရတယ်။
related: [ScreenToClient, TrackPopupMenu, GetWindowRect]
pitfalls:
  - "POINT ကို နေရာမှာတင် ပြန်ရေးပေးတယ် (in/out) — မူရင်းတန်ဖိုး ပျောက်သွားမယ်။"
  - "Client area ဆိုတာ title bar နဲ့ border မပါတဲ့ အတွင်းပိုင်းပဲ။"
keywords: [coordinate ပြောင်း, client to screen, နေရာတွက်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ClientToScreen(
  HWND    hWnd,
  LPPOINT lpPoint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | အခြေခံမယ့် window |
| lpPoint | <span class="sal sal-inout">[in, out]</span> | LPPOINT | Client အမှတ် ထည့်ပေး၊ screen အမှတ် ပြန်ရ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_CONTEXTMENU` | `0x007B` | Right-click menu message — screen နေရာ ပါလာတယ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPPOINT` | `POINT` struct (x, y) ရဲ့ လိပ်စာ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
POINT pt = {0, 0};
ClientToScreen(hwnd, &pt); /* pt = window ထောင့်ရဲ့ screen နေရာ */
```
