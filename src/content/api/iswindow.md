---
name: IsWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  HWND တစ်ခုက တကယ့် window ဟုတ်သေးလား စစ်တာ။ Window ပိတ်သွားပြီးရင် handle အဟောင်းက အသုံးမဝင်တော့ဘူး။
why_use: >-
  Handle ကို ကြာကြာ သိမ်းထားရင် သုံးခါနီးတိုင်း စစ်သင့်တယ်။ <b>သေပြီးသား window ကို message ပို့မိတာ</b> က bug အဖြစ်များတယ်။
related: [FindWindowW, DestroyWindow, EnumWindows]
pitfalls:
  - "HWND တန်ဖိုးကို Windows က ပြန်သုံးတတ်တယ် — အဟောင်းသေပြီး အသစ်တစ်ခုက တန်ဖိုးတူ ရသွားနိုင်တယ်။ `TRUE` ဆိုတိုင်း မူလ window ပဲလို့ အာမမခံနိုင်ဘူး။"
keywords: [is window, window ဟုတ်လား, handle စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsWindow(
  HWND hWnd
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | စစ်မယ့် လက်မှတ်နံပါတ် (handle) |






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

Window အစစ် ဖြစ်နေသေးရင် သုညမဟုတ်တာ၊ မဟုတ်ရင် 0။

## Example

```c
if (IsWindow(hwnd))
    ShowWindow(hwnd, SW_SHOW);
else
    hwnd = NULL;   /* သေသွားပြီ */
```
