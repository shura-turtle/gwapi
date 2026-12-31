---
name: WinHttpCreateUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  URL_COMPONENTS အပိုင်းတွေကနေ URL စာသား ပြန်ဆောက်တာ — CrackUrl ရဲ့ ပြောင်းပြန်။
why_use: >-
  Host/path ပြောင်းပြီး URL အသစ် ဆောက်ဖို့၊ redirect URL တည်ဆောက်ဖို့။
related: [WinHttpCrackUrl]
pitfalls:
  - "Buffer မလောက်ရင် lpdwUrlLength ထဲမှာ လိုတဲ့အရှည် ပြန်ပေးပြီး FALSE ကျတယ်။"
  - "အပိုင်းတွေ မပြည့်စုံရင် ထွက်လာတဲ့ URL က မမှန်နိုင်ဘူး။"
keywords: [winhttp, url ဆောက်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCreateUrl(
  LPURL_COMPONENTS lpUrlComponents,
  DWORD            dwFlags,
  LPWSTR           pwszUrl,
  LPDWORD          lpdwUrlLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUrlComponents | <span class="sal sal-in">[in]</span> | URL_COMPONENTS | URL အပိုင်းတွေ ပါတဲ့ struct |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flag များ — `ICU_ESCAPE` စသည်။ Values page ကြည့် |
| pwszUrl | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | URL စာသားကို လက်ခံမယ့် buffer — API က ဒီထဲ ရေးပေးတယ်။ Optional — အရှည်ပဲ မေးချင်ရင် NULL |
| lpdwUrlLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်လာတုန်းက buffer အရွယ်အစား (လုံး)၊ ပြန်ထွက်တော့ တကယ်ရေးတဲ့/လိုတဲ့ အရှည်ကို လက်ခံရရှိမယ် |

## Values

**[dwFlags — ICU_* Values →](/gwapi/api/winhttpcreateurl/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ရေးထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲကို စာသား ရေးပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `URL_COMPONENTS` | URL ကို scheme/host/port/path စသည် အပိုင်းလိုက် ခွဲထားတဲ့ struct။ dwStructSize ကို အရင် ဖြည့်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WCHAR url[512]; DWORD len = 512;
WinHttpCreateUrl(&uc, 0, url, &len);
```
