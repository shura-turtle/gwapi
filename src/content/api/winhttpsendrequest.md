---
name: WinHttpSendRequest
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  WinHTTP request ကို ပို့တာ။ ဒါပေမယ့် WinINet နဲ့ မတူဘူး — ပို့ပြီးရင် WinHttpReceiveResponse ကို ထပ်ခေါ်မှ response စရတယ်။
why_use: >-
  WinHTTP chain မှာ request ဆောက်တာ WinHttpOpenRequest (catalog နောက်ပိုင်း)၊ ပို့တာ ဒါ၊ response လက်ခံတာ WinHttpReceiveResponse။
related: [WinHttpConnect, HttpSendRequestW]
pitfalls:
  - "WinHttpReceiveResponse မခေါ်ဘဲ response ဖတ်လို့မရဘူး — WinINet နဲ့ အဓိကကွာတဲ့နေရာ။"
  - "dwTotalLength က body စုစုပေါင်း အရွယ်အစား — chunk ခွဲပို့ရင် ဒါကိုမှန်အောင်ပေး။"
keywords: [winhttp, request ပို့, response]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WinHttpSendRequest(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  LPVOID    lpOptional,
  DWORD     dwOptionalLength,
  DWORD     dwTotalLength,
  DWORD_PTR dwContext
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hRequest | HINTERNET | HTTP request ရဲ့ လက်မှတ်နံပါတ် (handle) — WinHttpOpenRequest ကရတာ |
| lpszHeaders | LPCWSTR | အပို header။ မရှိရင် `WINHTTP_NO_ADDITIONAL_HEADERS` |
| dwHeadersLength | DWORD | Header အရှည်။ -1 = null-terminated |
| lpOptional | LPVOID | POST body။ မရှိရင် `WINHTTP_NO_REQUEST_DATA` |
| dwOptionalLength | DWORD | ဒီတစ်ခါ ပို့တဲ့ body အရွယ်အစား |
| dwTotalLength | DWORD | Body စုစုပေါင်း အရွယ်အစား |
| dwContext | DWORD_PTR | ပုံမှန် `0` |

## တန်ဖိုးများ

**[HTTP status code အဓိကများ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/winhttpsendrequest/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hRequest`** — internet session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: WinHttpOpenRequest။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `DWORD_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!WinHttpSendRequest(req, WINHTTP_NO_ADDITIONAL_HEADERS, 0,
        WINHTTP_NO_REQUEST_DATA, 0, 0, 0)) {
    printf("send fail: %lu\n", GetLastError());
}
/* မဖြစ်မနေ ဆက်ခေါ်ရမယ်: */
WinHttpReceiveResponse(req, NULL);
```



## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — C2 beacon / exfiltration (MITRE ATT&CK T1071.001, T1041)။** `WinHttpSendRequest` က WinHTTP request ကို တကယ် ပို့တဲ့ အဆင့်ဖြစ်လို့ beacon နဲ့ ခိုးထားတဲ့ data က ဒီကနေ ထွက်သွားတယ်။ HTTPS သုံးရင် content ကို လမ်းမှာ မမြင်ရဘူး။ Service အနေနဲ့ run နေတဲ့ malware က user မရှိချိန်မှာပါ အချိန်ခြားပြီး beacon ပို့နေနိုင်လို့ ညဘက် traffic ထဲမှာ ထင်ရှားတတ်တယ်။ Jitter ထည့်ပြီး အချိန်မှန်မှုကို ဖုံးထားတတ်တယ်။

**Defender detection:** Proxy/firewall log မှာ အချိန်ခြား မှန်တဲ့ request pattern၊ အလုပ်ချိန်ပြင်ပ traffic၊ bytes-out ပမာဏ။ Sysmon Event ID 3 (NetworkConnect) နဲ့ Event ID 22 (DNSQuery) ကို process အမည်နဲ့ တွဲကြည့်ပြီး service binary ရဲ့ တည်နေရာကိုပါ စစ်ပါ။

ကာကွယ်ရန် — egress ကို proxy ဖြတ်ခိုင်းပြီး beacon pattern နဲ့ အချိန်ပြင်ပ upload တွေကို alert ထားပါ။
