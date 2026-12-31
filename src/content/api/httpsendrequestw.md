---
name: HttpSendRequestW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ပြင်ထားတဲ့ HTTP request ကို တကယ်ပို့တာ။ Header နဲ့ POST body ကို ဒီမှာထည့်တယ်။ Response ကို InternetReadFile နဲ့ ဆက်ဖတ်ရတယ်။
why_use: >-
  WinINet chain ရဲ့ နောက်ဆုံးအဆင့်။ ဒါပြီးမှ server အဖြေ ရတယ်။
related: [HttpOpenRequestW, WinHttpSendRequest]
pitfalls:
  - "Send အောင်မြင်တိုင်း HTTP 200 မဟုတ်ဘူး — status code ကို HttpQueryInfo နဲ့ သီးသန့်စစ်ရတယ်။"
keywords: [wininet, http ပို့, post body]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL HttpSendRequestW(
  HINTERNET hRequest,
  LPCWSTR   lpszHeaders,
  DWORD     dwHeadersLength,
  LPVOID    lpOptional,
  DWORD     dwOptionalLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | HTTP request ရဲ့ handle — HttpOpenRequestW ကရတာ |
| lpszHeaders | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | အပို header တွေ။ မရှိရင် `NULL` |
| dwHeadersLength | <span class="sal sal-in">[in]</span> | DWORD | Header အရှည်။ -1 ဆိုရင် null-terminated အတိုင်း |
| lpOptional | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | POST body data။ GET ဆို `NULL` |
| dwOptionalLength | <span class="sal sal-in">[in]</span> | DWORD | Body အရွယ်အစား |

## Values

**[HTTP status code အဓိကများ Values →](/gwapi/api/httpsendrequestw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hRequest`** — internet session/connection/request ရဲ့ handle။ ရတဲ့နေရာ: HttpOpenRequestW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!HttpSendRequestW(req, NULL, 0, NULL, 0)) {
    printf("send fail: %lu\n", GetLastError());
}
/* အခု InternetReadFile(req, ...) နဲ့ response ဖတ် */
```



## Malicious usage

**Attacker view** — **Technique — C2 beacon / exfiltration ပို့ခြင်း (MITRE ATT&CK T1071.001, T1041)။** `HttpSendRequestW` က ပြင်ထားတဲ့ HTTP request ကို တကယ် ပို့တဲ့ အဆင့်ဖြစ်လို့ beacon အချက်ပြနဲ့ ခိုးထားတဲ့ data တွေက ဒီကနေ အပြင်ထွက်သွားတယ်။ HTTPS သုံးရင် လမ်းမှာ ကြည့်လို့ မရဘဲ proxy ကလည်း destination domain ကိုပဲ မြင်ရတယ်။ Malware က အချိန်ခြားပြီး request ပို့၊ server ပြန်စာထဲက အမိန့်ကို ဖတ်တဲ့ စက်ဝန်းကို ဒီ function နဲ့ လည်ပတ်တယ်။

**Defender view** — Proxy log မှာ တူညီတဲ့ domain ကို ပုံမှန်အချိန်ခြား (jitter ပါရင်တောင် ပျမ်းမျှမှန်) request တွေ၊ bytes-out ပမာဏ ရုတ်တရက် ကြီးလာတာ။ Sysmon Event ID 22 (DNSQuery) နဲ့ Event ID 3 (NetworkConnect) ကို process နဲ့ တွဲကြည့်ပါ။

Defense — egress proxy နဲ့ TLS inspection ကို သုံးပြီး beacon pattern နဲ့ upload ပမာဏ ပုံမှန်မဟုတ်တာကို alert ထားပါ။
