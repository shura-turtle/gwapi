---
name: DestroyWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window တစ်ခုကို ဖျက်ပစ်တာ။ ဖျက်တဲ့အခါ `WM_DESTROY` message ရောက်လာပြီး child window တွေပါ အတူ ပျောက်သွားတယ်။
why_use: >-
  Window ပိတ်တဲ့ အလုပ်ကို တကယ်လုပ်ပေးတာ ဒီ API ပဲ။ <b>`WM_CLOSE` ရရင် ဒါကို ခေါ်၊ `WM_DESTROY` ရရင် PostQuitMessage ခေါ်</b> — ဒါ ပုံမှန် အစီအစဉ်ပဲ။
related: [CreateWindowExW, PostQuitMessage, IsWindow]
pitfalls:
  - "ကိုယ့် thread က ဆောက်ထားတဲ့ window ကိုပဲ ဖျက်လို့ရတယ်။ တခြား program ရဲ့ window ကို ဖျက်လို့ မရဘူး — `WM_CLOSE` ပို့ရတယ်။"
keywords: [destroy window, window ဖျက်, WM_DESTROY, window ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DestroyWindow(
  HWND hWnd
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | ဖျက်မယ့် window |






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

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရင် 0။ တခြား thread ပိုင် window ဆို ကျတယ်။

## Example

```c
case WM_CLOSE:
    DestroyWindow(hwnd);  /* WM_DESTROY ရောက်လာမယ် */
    return 0;
```
