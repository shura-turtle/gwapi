---
name: SetTimer
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  အချိန်သတ်မှတ်ပြီး `WM_TIMER` message ကို ထပ်တလဲလဲ ပို့ခိုင်းတာ။ ဥပမာ တစ်စက္ကန့်တိုင်း အလုပ်တစ်ခု လုပ်ချင်ရင် သုံးတယ်။
why_use: >-
  နာရီပြတာ၊ အခြေအနေ စစ်တာ၊ animation တို့မှာ သုံးတယ်။ <b>Thread အသစ် မဆောက်ဘဲ</b> အချိန်မှန် အလုပ်လုပ်နိုင်တယ်။
related: [KillTimer, GetMessageW, DispatchMessageW]
pitfalls:
  - "Timer က အတိအကျ မဟုတ်ဘူး — message queue ပိတ်နေရင် နောက်ကျတယ်။ တိကျတဲ့ အချိန် လိုရင် မသုံးနဲ့။"
  - "တူညီတဲ့ ID နဲ့ ထပ်ခေါ်ရင် အဟောင်းကို အစားထိုးသွားတယ်။"
keywords: [set timer, WM_TIMER, အချိန်သတ်မှတ်, timer]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT_PTR SetTimer(
  HWND      hWnd,
  UINT_PTR  nIDEvent,
  UINT      uElapse,
  TIMERPROC lpTimerFunc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | `WM_TIMER` လက်ခံမယ့် window။ `NULL` ဆိုရင် callback ပဲ သုံးရမယ် |
| nIDEvent | <span class="sal sal-in">[in]</span> | UINT_PTR | Timer ID။ ကိုယ်ကြိုက်တာ ပေး (ဥပမာ 1) |
| uElapse | <span class="sal sal-in">[in]</span> | UINT | ဘယ်နှစ်မီလီစက္ကန့်တိုင်း ပို့မလဲ။ 1000 = ၁ စက္ကန့် |
| lpTimerFunc | <span class="sal sal-in">[in]</span> | TIMERPROC | Callback function။ `WM_TIMER` ပဲ လိုချင်ရင် `NULL` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `USER_TIMER_MINIMUM` | `0xA (10)` | Timer အနည်းဆုံး ကြာချိန် (ms) |
| `USER_TIMER_MAXIMUM` | `0x7FFFFFFF` | Timer အများဆုံး ကြာချိန် (ms) |
| `WM_TIMER` | `0x0113` | Timer ပြည့်ရင် ရမယ့် message |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် timer ID၊ ကျရင် 0။ `hWnd` က `NULL` ဆိုရင် ပြန်ရတဲ့ ID ကိုပဲ KillTimer မှာ သုံးရတယ်။

## Example

```c
SetTimer(hwnd, 1, 1000, NULL);   /* ၁ စက္ကန့်တိုင်း */

/* WndProc ထဲမှာ */
case WM_TIMER:
    if (wParam == 1) { /* တစ်စက္ကန့် ပြည့်ပြီ */ }
    return 0;
```
