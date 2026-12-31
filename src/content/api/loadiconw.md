---
name: LoadIconW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Icon ပုံ ယူတာ။ Window ရဲ့ ဘယ်ဘက်အပေါ်ထောင့်နဲ့ taskbar မှာ ပေါ်တဲ့ ပုံလေးပေါ့။
why_use: >-
  Window class မှာ icon သတ်မှတ်ရင် title bar နဲ့ taskbar မှာ ကိုယ့်ပုံ ပေါ်တယ်။ <b>အသင့်သုံး `IDI_APPLICATION`</b> နဲ့ အရင်စမ်းလို့ရတယ်။
related: [RegisterClassExW, LoadCursorW, CreateWindowExW]
pitfalls:
  - "Icon အရွယ်အစား အမျိုးမျိုး လိုရင် ဒီအစား LoadImageW သုံးတာ ပိုကောင်းတယ်။ ဒီ API က ပုံမှန် အရွယ်ပဲ ပေးတယ်။"
keywords: [load icon, LoadIconA, icon ပုံ, IDI_APPLICATION]
last_updated: "2026-12-30"
---

## Prototype

```c
HICON LoadIconW(
  HINSTANCE hInstance,
  LPCWSTR   lpIconName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> | HINSTANCE | Resource ပါတဲ့ module။ အသင့်သုံး icon ဆို `NULL` |
| lpIconName | <span class="sal sal-in">[in]</span> | LPCWSTR | Icon နာမည်။ အသင့်သုံးဆို `IDI_APPLICATION`၊ `IDI_ERROR`၊ `IDI_WARNING` |

## Values

**[lpIconName (IDI_*) Values →](/gwapi/api/loadiconw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hInstance`** — DLL/module ရဲ့ handle။ ရတဲ့နေရာ: LoadLibraryW / GetModuleHandleW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINSTANCE` | Program/DLL ရဲ့ handle — HMODULE နဲ့ အတူတူပဲ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် icon handle၊ ကျရင် `NULL`။

## Example

```c
wc.hIcon = LoadIconW(NULL, IDI_APPLICATION);
```
