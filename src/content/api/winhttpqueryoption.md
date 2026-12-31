---
name: WinHttpQueryOption
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Handle ပေါ်က option တန်ဖိုးကို ပြန်ဖတ်တာ — SetOption ရဲ့ အတွဲ။
why_use: >-
  လက်ရှိ timeout/proxy/TLS setting ကို စစ်ဖို့။
related: [WinHttpSetOption]
pitfalls:
  - "Buffer မလောက်ရင် lpdwBufferLength ထဲမှာ လိုတဲ့အရွယ် ပြန်ပေးတယ်။"
  - "တချို့ option က query ပဲ ရတယ်၊ set မရဘူး (ဥပမာ handle type)။"
keywords: [winhttp, option ဖတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryOption(
  HINTERNET hInternet,
  DWORD     dwOption,
  LPVOID    lpBuffer,
  LPDWORD   lpdwBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session / connection / request handle တစ်ခု |
| dwOption | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် option လဲ ဆိုတဲ့ `WINHTTP_OPTION_*` တန်ဖိုး။ Values page ကြည့် |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Option တန်ဖိုးကို လက်ခံမယ့် buffer — API က ဒီထဲ ရေးပေးတယ်။ Optional — အရွယ်ပဲ မေးချင်ရင် NULL |
| lpdwBufferLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်လာတုန်းက buffer အရွယ်အစား၊ ပြန်ထွက်တော့ တကယ်ရေးတဲ့/လိုတဲ့ အရွယ်အစားကို လက်ခံရရှိမယ် |

## Values

**[dwOption — WINHTTP_OPTION_* Values →](/gwapi/api/winhttpqueryoption/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD type = 0, size = sizeof(type);
WinHttpQueryOption(req, WINHTTP_OPTION_HANDLE_TYPE, &type, &size);
```
