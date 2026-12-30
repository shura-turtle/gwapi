---
name: UpdateWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window ကို 'အခုချက်ချင်း ပြန်ဆွဲ' လို့ ပြောတာ။ ပုံမှန်ဆို Windows က အချိန်ရမှ ဆွဲပေးပေမယ့် ဒါက ချက်ချင်း `WM_PAINT` ပို့ပေးတယ်။
why_use: >-
  Window အသစ် ပြပြီးပြီးချင်း အတွင်းပိုင်း ဗလာမဖြစ်အောင် <b>ShowWindow ပြီးရင် ဒါကို ခေါ်တာ</b> ပုံမှန် ပုံစံပဲ။
related: [ShowWindow, BeginPaint, CreateWindowExW]
pitfalls:
  - "ပြန်ဆွဲစရာ နေရာ (invalid region) မရှိရင် ဘာမှ မလုပ်ဘူး။ အတင်းဆွဲချင်ရင် အရင် InvalidateRect ခေါ်ရတယ်။"
keywords: [update window, WM_PAINT, ပြန်ဆွဲ, redraw]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UpdateWindow(
  HWND hWnd
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | ပြန်ဆွဲခိုင်းမယ့် window |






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
ShowWindow(hwnd, SW_SHOW);
UpdateWindow(hwnd);   /* ချက်ချင်း ဆွဲခိုင်း */
```
