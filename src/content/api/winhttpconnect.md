---
name: WinHttpConnect
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  WinHTTP session ကနေ server တစ်ခုအတွက် connection handle ဆောက်တာ။ တကယ် TCP ချိတ်တာတော့ request ပို့တဲ့အချိန်မှ။
why_use: >-
  WinHTTP chain ရဲ့ ဒုတိယအဆင့်။ Server နာမည်နဲ့ port ပေးရတယ်။
related: [WinHttpOpen, WinHttpSendRequest]
pitfalls:
  - "ဒါက handle ဆောက်ရုံပဲ — server မရှိလည်း ဒီအဆင့်မှာ အောင်မြင်တတ်တယ်။ Error က send အဆင့်မှ ပေါ်တယ်။"
keywords: [winhttp, server ချိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET WinHttpConnect(
  HINTERNET     hSession,
  LPCWSTR       pswzServerName,
  INTERNET_PORT nServerPort,
  DWORD         dwReserved
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hSession | HINTERNET | WinHTTP session ရဲ့ လက်မှတ်နံပါတ် (handle) — WinHttpOpen ကရတာ |
| pswzServerName | LPCWSTR | Server နာမည်။ ဥပမာ `L"example.com"` |
| nServerPort | INTERNET_PORT | `INTERNET_DEFAULT_HTTPS_PORT` စသည် |
| dwReserved | DWORD | အမြဲ `0` |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nServerPort — ပုံမှန် port များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `INTERNET_DEFAULT_HTTP_PORT` | `0x50 (80)` | HTTP |
| `INTERNET_DEFAULT_HTTPS_PORT` | `0x01BB (443)` | HTTPS |
| `INTERNET_DEFAULT_PORT` | `0x0 (0)` | Scheme အလိုက် default |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSession`** — internet session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: WinHttpOpen။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် connection handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HINTERNET c = WinHttpConnect(h, L"example.com",
    INTERNET_DEFAULT_HTTPS_PORT, 0);
```

