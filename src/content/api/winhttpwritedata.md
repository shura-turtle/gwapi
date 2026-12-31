---
name: WinHttpWriteData
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Request body ကို အပိုင်းလိုက် (chunk) ပို့တာ — SendRequest မှာ total length ကြိုပြောထားရတယ်။
why_use: >-
  ကြီးတဲ့ POST/PUT body (file upload) ကို တစ်ခါတည်း memory ထဲ မတင်ဘဲ ပို့ဖို့။
related: [WinHttpSendRequest, WinHttpReadData]
pitfalls:
  - "dwTotalLength ထက် ပိုပို့ရင် error ကျတယ် — စုစုပေါင်း အရွယ်အစား မှန်အောင် ကြိုတွက်ထား။"
  - "ပို့ပြီးရင် WinHttpReceiveResponse ခေါ်မှ response ရတယ်။"
keywords: [winhttp, upload, body ပို့]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpWriteData(
  HINTERNET hRequest,
  LPCVOID   lpBuffer,
  DWORD     dwNumberOfBytesToWrite,
  LPDWORD   lpdwNumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — SendRequest လုပ်ပြီးသား (body မပြည့်သေး) |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | ပို့မယ့် data ရှိတဲ့ buffer |
| dwNumberOfBytesToWrite | <span class="sal sal-in">[in]</span> | DWORD | ဒီတစ်ခါ ပို့မယ့် byte အရေအတွက် |
| lpdwNumberOfBytesWritten | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ်ပို့ပြီးတဲ့ byte အရေအတွက်ကို လက်ခံရရှိမယ့် DWORD ရဲ့ လိပ်စာ |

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
DWORD written = 0;
WinHttpWriteData(req, data, dataLen, &written);
```

## Malicious usage

**Attacker view** — **Technique — Exfiltration Over Web Service / C2 Channel (MITRE ATT&CK T1041)။** ခိုးထားတဲ့ data ကို chunk ခွဲပြီး HTTPS POST နဲ့ တင်ပို့တာ ဒီ function ကနေ ဖြစ်တယ်။

**Defender view** — Proxy log မှာ bytes-out ပမာဏ ကြီးတာ၊ အလုပ်ချိန်ပြင်ပ upload တွေကို စစ်ပါ။

Defense — egress DLP / proxy inspection ထားပြီး upload ပမာဏကို alert ထားပါ။
