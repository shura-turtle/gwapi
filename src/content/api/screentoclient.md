---
name: ScreenToClient
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Screen တစ်ခုလုံးရဲ့ အမှတ်တစ်ခုကို window အတွင်းပိုင်း (client area) ရဲ့ အမှတ်အဖြစ် ပြောင်းပေးတာ။
why_use: >-
  Mouse က screen ဘယ်နေရာမှာ ရှိလဲ သိပြီး <b>ကိုယ့် window ထဲမှာ ဘယ်နေရာလဲ</b> တွက်ချင်ရင် ဒါကို သုံးရတယ်။
related: [ClientToScreen, TrackPopupMenu, GetWindowRect]
pitfalls:
  - "POINT ကို နေရာမှာတင် ပြန်ရေးပေးတယ် (in/out)။"
  - "အမှတ်က window အပြင်ဘက်မှာ ရှိရင် အနှုတ်တန်ဖိုးတွေ ရနိုင်တယ် — error မဟုတ်ဘူး။"
keywords: [coordinate ပြောင်း, screen to client, mouse နေရာ]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ScreenToClient(
  HWND    hWnd,
  LPPOINT lpPoint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | အခြေခံမယ့် window |
| lpPoint | <span class="sal sal-inout">[in, out]</span> | LPPOINT | Screen အမှတ် ထည့်ပေး၊ client အမှတ် ပြန်ရ |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WM_MOUSEMOVE` | `0x0200` | Mouse ရွေ့တဲ့ message — client နေရာ ပါလာပြီးသား |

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
POINT pt;
GetCursorPos(&pt);
ScreenToClient(hwnd, &pt); /* pt = window ထဲက mouse နေရာ */
```
