---
name: WinHttpAddRequestHeaders
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Request မှာ header ထပ်ထည့်/အစားထိုး/ဖျက်တာ — send မလုပ်ခင် ခေါ်ရတယ်။
why_use: >-
  Custom header (Authorization, Content-Type, User-Agent စသည်) ထည့်ဖို့။
related: [WinHttpOpenRequest, WinHttpSendRequest, WinHttpQueryHeaders]
pitfalls:
  - "Header စာသားက `L\"Name: value\\r\\n\"` ပုံစံ ဖြစ်ရတယ် — colon နဲ့ CRLF မပါရင် error ကျတတ်တယ်။"
  - "REPLACE flag သုံးပြီး value မပါရင် header ကို ဖျက်ပစ်တယ်။"
keywords: [winhttp, header ထည့်, authorization]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpAddRequestHeaders(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  DWORD     dwModifiers
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — send မလုပ်ရသေး |
| lpszHeaders | <span class="sal sal-in">[in]</span> | LPCWSTR | ထည့်မယ့် header စာသား၊ ဥပမာ `L"Content-Type: application/json\r\n"` |
| dwHeadersLength | <span class="sal sal-in">[in]</span> | DWORD | Header စာသား အရှည် (လုံး)။ -1 ဆိုရင် null-terminated လို့ ယူတယ် |
| dwModifiers | <span class="sal sal-in">[in]</span> | DWORD | `WINHTTP_ADDREQ_FLAG_*` — ADD / REPLACE / ADD_IF_NEW စသည်။ Values page ကြည့် |

## Values

**[dwModifiers — WINHTTP_ADDREQ_FLAG_* Values →](/gwapi/api/winhttpaddrequestheaders/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpAddRequestHeaders(req,
    L"Content-Type: application/json\r\n", -1,
    WINHTTP_ADDREQ_FLAG_ADD);
```

## Malicious usage

**Attacker view** — **Technique — C2 header spoofing (MITRE ATT&CK T1071.001)။** User-Agent ကို browser လို ဟန်ဆောင်တာ၊ custom header ထဲမှာ C2 token/data ဝှက်ပို့တာတွေ ဒီနေရာက ဖြစ်တယ်။

**Defender view** — User-Agent နဲ့ process/TLS fingerprint မကိုက်တာ၊ custom header ထဲမှာ base64 လို data ပါတာ။

Defense — proxy မှာ header anomaly စစ်ပြီး UA/process mismatch ကို alert ထားပါ။
