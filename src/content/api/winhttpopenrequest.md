---
name: WinHttpOpenRequest
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Connection handle ကနေ HTTP request တစ်ခု ဆောက်တာ — method (GET/POST) နဲ့ path ပေးရတယ်။ HTTPS ဆိုရင် `WINHTTP_FLAG_SECURE` ထည့်ရတယ်။
why_use: >-
  WinHTTP chain ရဲ့ တတိယအဆင့်: Open → Connect → ဒါ → SendRequest → ReceiveResponse။
related: [WinHttpConnect, WinHttpSendRequest, WinHttpAddRequestHeaders]
pitfalls:
  - "HTTPS သုံးချင်ရင် port 443 ပေးရုံနဲ့ မလုံလောက်ဘူး — `WINHTTP_FLAG_SECURE` flag ပါ ထည့်မှ TLS ဖြစ်တယ်။"
  - "pwszObjectName က path ပဲ (`L\"/index.html\"`)၊ host နာမည် ထည့်စရာ မလိုဘူး — host က WinHttpConnect မှာ ပေးပြီးသား။"
keywords: [winhttp, request ဆောက်, GET POST, https flag]
last_updated: "2026-12-31"
---

## Prototype

```c
HINTERNET WinHttpOpenRequest(
  HINTERNET hConnect,
  LPCWSTR   pwszVerb,
  LPCWSTR   pwszObjectName,
  LPCWSTR   pwszVersion,
  LPCWSTR   pwszReferrer,
  LPCWSTR   *ppwszAcceptTypes,
  DWORD     dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConnect | <span class="sal sal-in">[in]</span> | HINTERNET | Connection handle — WinHttpConnect ကရတာ |
| pwszVerb | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | HTTP method စာသား၊ ဥပမာ `L"GET"` / `L"POST"`။ Optional — NULL ပေးရင် GET ဖြစ်တယ် |
| pwszObjectName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Server ပေါ်က path၊ ဥပမာ `L"/api/data?x=1"`။ Optional — NULL ဆိုရင် root `/` |
| pwszVersion | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | HTTP version စာသား။ Optional — NULL ဆိုရင် HTTP/1.1 |
| pwszReferrer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Referer header အတွက် URL။ Optional — မရှိရင် `WINHTTP_NO_REFERER` (NULL) |
| ppwszAcceptTypes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR* | လက်ခံတဲ့ MIME type စာရင်း (NULL နဲ့ ပိတ်)။ Optional — ပုံမှန် `WINHTTP_DEFAULT_ACCEPT_TYPES` (NULL) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Flag များ — HTTPS ဆိုရင် `WINHTTP_FLAG_SECURE`။ Values page ကြည့် |

## Values

**[dwFlags Values →](/gwapi/api/winhttpopenrequest/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် request handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HINTERNET req = WinHttpOpenRequest(conn, L"GET", L"/",
    NULL, WINHTTP_NO_REFERER,
    WINHTTP_DEFAULT_ACCEPT_TYPES, WINHTTP_FLAG_SECURE);
```

## Malicious usage

**Attacker view** — **Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001)။** Request ဆောက်တဲ့နေရာမှာ method နဲ့ path ကို သတ်မှတ်တယ် — malware က C2 path ကို ပုံမှန် URL လို ဟန်ဆောင်ထားတတ်ပြီး POST နဲ့ beacon ပို့တတ်တယ်။ `WINHTTP_FLAG_SECURE` ပါရင် TLS ဖြစ်လို့ လမ်းမှာ content မမြင်ရဘူး။

**Defender view** — Process က WinHTTP သုံးပြီး မသိတဲ့ host/path တွေကို မှန်မှန် request ပို့နေတာ၊ Sysmon Event ID 3 နဲ့ proxy log မှာ စစ်ပါ။

Defense — egress ကို proxy ဖြတ်ခိုင်းပြီး မသိတဲ့ destination တွေကို alert ထားပါ။
