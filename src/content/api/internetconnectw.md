---
name: InternetConnectW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  WinINet session ကနေ server တစ်ခုဆီ connection ဖွင့်တာ။ HTTP ဆိုရင် ဒီ connection ကနေ request တွေ ဆက်ပို့တယ်။
why_use: >-
  InternetOpenW ပြီးရင် ဒုတိယအဆင့်။ Server နာမည်နဲ့ port ကို ဒီမှာပေးရတယ်။
related: [InternetOpenW, HttpOpenRequestW]
pitfalls:
  - "HTTPS ဆိုရင် port 443 + HttpOpenRequestW မှာ INTERNET_FLAG_SECURE ထည့်ရတယ်။ ဒီမှာတင် မပြီးဘူး။"
keywords: [wininet, server ချိတ်, http]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET InternetConnectW(
  HINTERNET     hInternet,
  LPCWSTR       lpszServerName,
  INTERNET_PORT nServerPort,
  LPCWSTR       lpszUserName,
  LPCWSTR       lpszPassword,
  DWORD         dwService,
  DWORD         dwFlags,
  DWORD_PTR     dwContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Internet session ရဲ့ handle — InternetOpenW ကရတာ |
| lpszServerName | <span class="sal sal-in">[in]</span> | LPCWSTR | Server နာမည်။ ဥပမာ `L"example.com"` (https:// မပါ) |
| nServerPort | <span class="sal sal-in">[in]</span> | INTERNET_PORT | HTTP `80` / HTTPS `443`၊ ဒါမှမဟုတ် `INTERNET_DEFAULT_HTTP_PORT` |
| lpszUserName / lpszPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Login လိုမှ။ ပုံမှန် `NULL` |
| dwService | <span class="sal sal-in">[in]</span> | DWORD | HTTP ဆို `INTERNET_SERVICE_HTTP` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |
| dwContext | <span class="sal sal-in">[in]</span> | DWORD_PTR | ပုံမှန် `0` |

## Values

**[dwService, nServerPort Values →](/gwapi/api/internetconnectw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hInternet`** — internet session/connection/request ရဲ့ handle။ ရတဲ့နေရာ: InternetOpenW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `DWORD_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် connection handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HINTERNET c = InternetConnectW(h, L"example.com",
    INTERNET_DEFAULT_HTTPS_PORT, NULL, NULL,
    INTERNET_SERVICE_HTTP, 0, 0);
```



## Malicious usage

**Attacker view** — **Technique — C2 server ချိတ်ဆက်ခြင်း (MITRE ATT&CK T1071.001)။** `InternetConnectW` က WinINet session ကနေ သတ်မှတ်ထားတဲ့ server (များသောအားဖြင့် တိုက်ခိုက်သူရဲ့ C2 domain) ကို ချိတ်တဲ့ အဆင့်ပါ။ Domain ကို hardcode လုပ်ထားတာလည်း ရှိသလို၊ DGA (domain generation algorithm) နဲ့ နေ့တိုင်း domain အသစ်တွေ ထုတ်ပြီး တစ်ခုခု အလုပ်လုပ်မလား စမ်းချိတ်တာလည်း ရှိတယ် — ဒါက blocklist ကို ရှောင်ဖို့ပါ။ FTP service ကိုလည်း ဒီ function နဲ့ ချိတ်နိုင်လို့ data ခိုးပို့တဲ့ လမ်းကြောင်းလည်း ဖြစ်နိုင်တယ်။

**Defender view** — Sysmon Event ID 22 (DNSQuery) မှာ ကျပန်းစာလုံးတွေနဲ့ domain အများကြီး ဆက်တိုက် query လုပ်ပြီး အများစု fail ဖြစ်နေရင် DGA အချက်ပြပါ။ Proxy log မှာ မသိတဲ့ domain၊ အသစ်မှတ်ပုံတင်ထားတဲ့ domain တွေကိုလည်း စစ်ပါ။

Defense — DNS filtering နဲ့ newly-registered domain တွေကို ပိတ်ထားပြီး DNS query log ကို စောင့်ကြည့်ပါ။
