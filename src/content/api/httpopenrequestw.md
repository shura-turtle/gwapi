---
name: HttpOpenRequestW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  HTTP request တစ်ခု ပြင်ဆင်တာ — GET/POST၊ URL လမ်းကြောင်း၊ HTTPS ဟုတ်/မဟုတ် ဒီမှာသတ်မှတ်တယ်။ တကယ်ပို့တာက HttpSendRequestW။
why_use: >-
  WinINet HTTP chain ရဲ့ တတိယအဆင့်။ Request ဆောက်ပြီး send လုပ်ရတယ်။
related: [InternetConnectW, HttpSendRequestW]
pitfalls:
  - "HTTPS အတွက် INTERNET_FLAG_SECURE မေ့ရင် plain HTTP နဲ့ သွားပြီး port 443 မှာ ကျမယ်။"
keywords: [wininet, http request, get, post]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET HttpOpenRequestW(
  HINTERNET hConnect,
  LPCWSTR   lpszVerb,
  LPCWSTR   lpszObjectName,
  LPCWSTR   lpszVersion,
  LPCWSTR   lpszReferrer,
  LPCWSTR   *lplpszAcceptTypes,
  DWORD     dwFlags,
  DWORD_PTR dwContext
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hConnect | HINTERNET | Server ချိတ်ဆက်မှုရဲ့ လက်မှတ်နံပါတ် (handle) — InternetConnectW ကရတာ |
| lpszVerb | LPCWSTR | `L"GET"` / `L"POST"`။ NULL ဆိုရင် GET |
| lpszObjectName | LPCWSTR | URL လမ်းကြောင်း။ ဥပမာ `L"/index.html"` |
| lpszVersion | LPCWSTR | ပုံမှန် `NULL` (HTTP/1.1) |
| lpszReferrer | LPCWSTR | ပုံမှန် `NULL` |
| lplpszAcceptTypes | LPCWSTR* | ပုံမှန် `NULL` |
| dwFlags | DWORD | HTTPS ဆို `INTERNET_FLAG_SECURE` |
| dwContext | DWORD_PTR | ပုံမှန် `0` |

## တန်ဖိုးများ

**[dwFlags တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/httpopenrequestw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hConnect`** — internet session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: InternetConnectW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `DWORD_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် request handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HINTERNET req = HttpOpenRequestW(c, L"GET", L"/",
    NULL, NULL, NULL, INTERNET_FLAG_SECURE, 0);
```



## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — C2 request ပြင်ဆင်ခြင်း (MITRE ATT&CK T1071.001)။** `HttpOpenRequestW` က HTTP request ရဲ့ method (GET/POST) နဲ့ path ကို သတ်မှတ်တဲ့ အဆင့်ဖြစ်လို့ malware က beacon ကို GET request လို ဟန်ဆောင်ပြီး ခိုးထားတဲ့ data ကို POST body ထဲ ထည့်ပို့ဖို့ ပြင်ဆင်တဲ့နေရာမှာ သုံးတယ်။ URL path ထဲမှာ စက်ရဲ့ ID လို အချက်အလက်ကို ဖုံးကွယ်ထည့်ထားတတ်လို့ proxy log မှာ URL က ရှည်ပြီး ကျပန်းဆန်နေတတ်တယ်။ Header တွေကိုလည်း browser လို ဟန်ဆောင်အောင် ပြင်နိုင်တယ်။

**Defender detection:** Proxy log မှာ ရှည်လျားပြီး ကျပန်းဆန်တဲ့ URL path တွေ၊ ပုံမှန်မဟုတ်တဲ့ header အစီအစဉ်၊ တူညီတဲ့ path ကို အချိန်ခြားပြီး ထပ်ခါထပ်ခါ တောင်းနေတဲ့ beacon pattern ကို ရှာပါ။ Sysmon Event ID 3 နဲ့ process ကို တွဲကြည့်ပါ။

ကာကွယ်ရန် — TLS inspection ပါတဲ့ proxy နဲ့ URL pattern တွေကို စစ်ဆေးပြီး beacon လို request တွေကို alert ထားပါ။
