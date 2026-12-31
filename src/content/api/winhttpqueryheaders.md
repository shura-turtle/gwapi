---
name: WinHttpQueryHeaders
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Response (ဒါမှမဟုတ် request) header တွေကို ဖတ်တာ — status code၊ content-type၊ cookie စသည်။
why_use: >-
  Status code စစ်ဖို့နဲ့ header တန်ဖိုး ရယူဖို့ မဖြစ်မနေ လိုတယ်။
related: [WinHttpReceiveResponse, WinHttpAddRequestHeaders]
pitfalls:
  - "Buffer အရွယ်အစား မလောက်ရင် `ERROR_INSUFFICIENT_BUFFER` ကျပြီး lpdwBufferLength ထဲမှာ လိုတဲ့အရွယ် ပြန်ပေးတယ် — အရင် NULL buffer နဲ့ အရွယ်မေးတဲ့ pattern သုံး။"
  - "Status code ကို ကိန်းအနေနဲ့ လိုရင် `WINHTTP_QUERY_FLAG_NUMBER` ပေါင်းထည့်။"
keywords: [winhttp, header ဖတ်, status code]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpQueryHeaders(
  HINTERNET hRequest,
  DWORD     dwInfoLevel,
  LPCWSTR   pwszName,
  LPVOID    lpBuffer,
  LPDWORD   lpdwBufferLength,
  LPDWORD   lpdwIndex
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — ReceiveResponse လုပ်ပြီးသား |
| dwInfoLevel | <span class="sal sal-in">[in]</span> | DWORD | ဘယ် header လဲ ဆိုတဲ့ `WINHTTP_QUERY_*` တန်ဖိုး + modifier flag။ Values page ကြည့် |
| pwszName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Custom header နာမည်။ Optional — dwInfoLevel နဲ့ သတ်မှတ်ပြီးသားဆိုရင် `WINHTTP_HEADER_NAME_BY_INDEX` (NULL) |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Header တန်ဖိုးကို လက်ခံမယ့် buffer — API က ဒီထဲ ရေးပေးတယ်။ Optional — အရွယ်ပဲ မေးချင်ရင် `WINHTTP_NO_OUTPUT_BUFFER` (NULL) |
| lpdwBufferLength | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်လာတုန်းက buffer အရွယ်အစား၊ ပြန်ထွက်တော့ တကယ်ရေးတဲ့/လိုတဲ့ အရွယ်အစားကို လက်ခံရရှိမယ် |
| lpdwIndex | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Header အညွှန်း (တူနေတဲ့ header အများကြီးရှိရင်)။ Optional — ပုံမှန် `WINHTTP_NO_HEADER_INDEX` (NULL) |

## Values

**[dwInfoLevel — WINHTTP_QUERY_* Values →](/gwapi/api/winhttpqueryheaders/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ — API က တန်ဖိုးကို အဲဒီနေရာမှာ ရေးပေးတယ် (out parameter) |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD status = 0, size = sizeof(status);
WinHttpQueryHeaders(req,
    WINHTTP_QUERY_STATUS_CODE | WINHTTP_QUERY_FLAG_NUMBER,
    WINHTTP_HEADER_NAME_BY_INDEX, &status, &size,
    WINHTTP_NO_HEADER_INDEX);
```

## Malicious usage

**Attacker view** — **Technique — C2 check-in (MITRE ATT&CK T1071.001)။** Beacon က status code 200 ရမှ အမိန့် ဆက်ဖတ်တဲ့ စစ်ဆေးမှုကို ဒီ function နဲ့ လုပ်တယ်။ Set-Cookie / custom header ထဲမှာ C2 data ဝှက်ထားတာလည်း ရှိတယ်။

**Defender view** — မသိတဲ့ host ကို မှန်မှန် poll လုပ်ပြီး status ပဲ စစ်နေတဲ့ pattern ကို proxy log မှာ ရှာပါ။

Defense — destination reputation နဲ့ beacon interval ကို alert ထားပါ။
