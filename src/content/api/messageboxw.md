---
name: MessageBoxW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  စာတိုလေးနဲ့ OK / Cancel ခလုတ်ပါတဲ့ popup box လေး ပေါ်လာအောင် လုပ်တာ။ Window program ရေးတဲ့နေရာမှာ အလွယ်ဆုံး စမ်းလို့ရတဲ့ API ပဲ။
why_use: >-
  Error ပြချင်၊ user ကို မေးချင်ရင် ကိုယ်ပိုင် window ဆောက်စရာမလိုဘူး။ <b>တစ်ကြောင်းတည်းနဲ့</b> box ပေါ်လာပြီး ဘယ်ခလုတ်နှိပ်လိုက်လဲ ပြန်သိရတယ်။
related: [CreateWindowExW, ShowWindow]
pitfalls:
  - "Box ပေါ်နေတုန်း program က အဲဒီနေရာမှာ ရပ်စောင့်နေတယ်။ Message loop ထဲကနေ ခဏခဏခေါ်ရင် window တွေ ထပ်ကုန်တတ်တယ်။"
keywords: [message box, popup, alert, MessageBoxA, သတိပေး box, OK Cancel]
last_updated: "2026-12-30"
---

## Prototype

```c
int MessageBoxW(
  HWND    hWnd,
  LPCWSTR lpText,
  LPCWSTR lpCaption,
  UINT    uType
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hWnd | HWND | Box ရဲ့ ပိုင်ရှင် window။ မရှိရင် `NULL` ပေး |
| lpText | LPCWSTR | Box ထဲမှာ ပြမယ့် စာသား။ ဥပမာ `L"Hello"` |
| lpCaption | LPCWSTR | Box အပေါ်ဆုံး title စာသား |
| uType | UINT | ခလုတ်နဲ့ icon အမျိုးအစား။ `MB_OK`၊ `MB_YESNO`၊ `MB_ICONERROR` စသဖြင့် `|` နဲ့တွဲ |

## တန်ဖိုးများ

**[uType, Return value တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/messageboxw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hWnd`** — window ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWND` | Window တစ်ခုရဲ့ လက်မှတ်နံပါတ် (handle)။ Window ကိုယ်တိုင်မဟုတ် — Windows ကို ပြတဲ့ နံပါတ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

နှိပ်လိုက်တဲ့ ခလုတ်ကို ပြန်ပေးတယ် — `IDOK`၊ `IDCANCEL`၊ `IDYES`၊ `IDNO` စသဖြင့်။ ကျရင် 0 ပြန်ပြီး `GetLastError()` စစ်ရတယ်။

## Example

```c
int r = MessageBoxW(NULL, L"ဆက်လုပ်မလား?", L"မေးခွန်း",
                    MB_YESNO | MB_ICONQUESTION);
if (r == IDYES) { /* user က Yes နှိပ်တယ် */ }
```
