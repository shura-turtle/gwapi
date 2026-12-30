---
name: KillTimer
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  SetTimer နဲ့ စထားတဲ့ timer ကို ရပ်ပစ်တာ။ မရပ်ရင် `WM_TIMER` က ဆက်လာနေမယ်။
why_use: >-
  Timer မလိုတော့ရင် ရပ်ရတယ်။ <b>Window ပိတ်ခါနီး `WM_DESTROY` ထဲမှာ</b> ရပ်တာ ပုံမှန်ပဲ။
related: [SetTimer, DestroyWindow]
pitfalls:
  - "`hWnd` နဲ့ ID နှစ်ခုလုံး SetTimer တုန်းကအတိုင်း တူရတယ်။ တစ်ခုခု မှားရင် မရပ်ဘဲ ကျန်နေမယ်။"
keywords: [kill timer, timer ရပ်, WM_TIMER ရပ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL KillTimer(
  HWND     hWnd,
  UINT_PTR uIDEvent
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | Timer ပိုင် window (SetTimer တုန်းက ပေးခဲ့တာ) |
| uIDEvent | UINT_PTR | ရပ်မယ့် timer ရဲ့ ID |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `USER_TIMER_MINIMUM` | `0xA (10)` | Timer အနည်းဆုံး ကြာချိန် (ms) |
| `USER_TIMER_MAXIMUM` | `0x7FFFFFFF` | Timer အများဆုံး ကြာချိန် (ms) |
| `WM_TIMER` | `0x0113` | Timer ပြည့်ရင် ရမယ့် message |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
KillTimer(hwnd, 1);
```
