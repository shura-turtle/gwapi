---
name: LoadCursorW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Mouse cursor ပုံစံ ယူတာ။ မြှား၊ လက်ညှိုး၊ စောင့်နေတဲ့ နာရီပုံ စတဲ့ Windows ရဲ့ အသင့်သုံး cursor တွေ ယူလို့ရတယ်။
why_use: >-
  Window class မှတ်ပုံတင်တဲ့အခါ cursor ပုံစံ သတ်မှတ်ရတယ်။ <b>`IDC_ARROW` ဆိုတဲ့ ပုံမှန်မြှား</b> က အသုံးအများဆုံးပဲ။
related: [RegisterClassExW, LoadIconW, CreateWindowExW]
pitfalls:
  - "`hInstance` ကို `NULL` ထားပြီး `IDC_*` သုံးရင် Windows ရဲ့ အသင့်သုံး cursor ရတယ်။ ကိုယ့် resource ဆိုရင် instance ပေးရတယ်။"
keywords: [load cursor, LoadCursorA, mouse cursor, IDC_ARROW, မြှား]
last_updated: "2026-12-30"
---

## Prototype

```c
HCURSOR LoadCursorW(
  HINSTANCE hInstance,
  LPCWSTR   lpCursorName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> | HINSTANCE | Resource ပါတဲ့ module။ အသင့်သုံး cursor ဆို `NULL` |
| lpCursorName | <span class="sal sal-in">[in]</span> | LPCWSTR | Cursor နာမည်။ အသင့်သုံးဆို `IDC_ARROW`၊ `IDC_HAND`၊ `IDC_WAIT` |

## Values

**[lpCursorName (IDC_*) Values →](/gwapi/api/loadcursorw/values/)**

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

အောင်မြင်ရင် cursor handle၊ ကျရင် `NULL`။ အသင့်သုံး cursor တွေကို DestroyCursor နဲ့ ဖျက်စရာ မလိုဘူး။

## Example

```c
wc.hCursor = LoadCursorW(NULL, IDC_ARROW);
```
