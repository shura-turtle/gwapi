---
name: SetWindowTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ရဲ့ title စာသား ပြောင်းတာ။ Button၊ textbox တွေမှာဆို အထဲက စာသားကိုပါ ပြောင်းပေးတယ်။
why_use: >-
  Title မှာ အခြေအနေ ပြချင်တာ၊ button စာသား ပြောင်းချင်တာမျိုးမှာ သုံးတယ်။ <b>Control တွေရဲ့ စာသား</b> ကိုင်တွယ်တဲ့ အလွယ်ဆုံး နည်းပဲ။
related: [GetWindowTextW, SendMessageW, FindWindowW]
pitfalls:
  - "တခြား program ရဲ့ window title ကို ဒါနဲ့ ပြောင်းလို့ မရဘူး။ ကိုယ့် process ထဲက window တွေပဲ ရတယ်။"
keywords: [set window text, SetWindowTextA, title ပြောင်း, စာသားထား]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetWindowTextW(
  HWND    hWnd,
  LPCWSTR lpString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | စာသားပြောင်းမယ့် window / control |
| lpString | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | စာသားအသစ်။ `NULL` ဆို ဖျက်ပစ်တယ် |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ handle။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။

## Example

```c
SetWindowTextW(hwnd, L"အလုပ်ပြီးပြီ - gwapi");
SetWindowTextW(hButton, L"နှိပ်ပါ");
```
