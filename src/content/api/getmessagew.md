---
name: GetMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  ကိုယ့် program အတွက် လာတဲ့ message တစ်ခုကို စောင့်ယူတာ။ Message မလာသေးရင် ဒီနေရာမှာပဲ ရပ်စောင့်နေတယ်၊ CPU မစားဘူး။ Window program ရဲ့ နှလုံးခုန်သံပဲ။
why_use: >-
  Window program က message တွေနဲ့ အသက်ရှင်တယ် — click၊ key နှိပ်၊ ပိတ်တာ အကုန် message ပဲ။ <b>GetMessageW → TranslateMessage → DispatchMessageW</b> ဆိုတဲ့ loop မရှိရင် window က ဘာမှ မတုံ့ပြန်ဘူး။
related: [TranslateMessage, DispatchMessageW, PeekMessageW, PostQuitMessage]
pitfalls:
  - "Return -1 ဆိုတာ error၊ 0 ဆိုတာ `WM_QUIT` (program ပိတ်ရတော့မယ်)။ `while (GetMessageW(...))` လို့ပဲ ရေးရင် error ဖြစ်တဲ့အခါ loop က အဆုံးမရှိ လည်နေမယ်။"
keywords: [message loop, GetMessageA, WM_QUIT, message စောင့်ယူ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetMessageW(
  LPMSG lpMsg,
  HWND  hWnd,
  UINT  wMsgFilterMin,
  UINT  wMsgFilterMax
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpMsg | LPMSG | ရလာတဲ့ message ကို ထည့်ပေးမယ့် `MSG` struct |
| hWnd | HWND | ဒီ window ရဲ့ message ပဲ ယူမလား။ ပုံမှန် `NULL` = ကိုယ့် thread ရဲ့ message အကုန် |
| wMsgFilterMin / Max | UINT | Message အမျိုးအစား စစ်ထုတ်ချင်ရင်။ ပုံမှန် 0, 0 = အကုန်ယူ |

## တန်ဖိုးများ

**[Return value, WM_* message အဓိကများ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getmessagew/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ပုံမှန် message ဆို သုညမဟုတ်တဲ့တန်ဖိုး၊ `WM_QUIT` ဆို 0၊ error ဆို -1။ ဒါကြောင့် -1 ကိုပါ စစ်ရတယ်။

## Example

```c
MSG msg;
int r;
while ((r = GetMessageW(&msg, NULL, 0, 0)) != 0) {
    if (r == -1) break;          /* error */
    TranslateMessage(&msg);
    DispatchMessageW(&msg);
}
return (int)msg.wParam;
```
