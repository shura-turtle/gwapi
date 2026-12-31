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

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | WinHTTP session ရဲ့ handle — WinHttpOpen ကရတာ |
| pswzServerName | <span class="sal sal-in">[in]</span> | LPCWSTR | Server နာမည်။ ဥပမာ `L"example.com"` |
| nServerPort | <span class="sal sal-in">[in]</span> | INTERNET_PORT | `INTERNET_DEFAULT_HTTPS_PORT` စသည် |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | အမြဲ `0` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nServerPort — ပုံမှန် port များ

| Name | Hex | Meaning |
|---|---|---|
| `INTERNET_DEFAULT_HTTP_PORT` | `0x50 (80)` | HTTP |
| `INTERNET_DEFAULT_HTTPS_PORT` | `0x01BB (443)` | HTTPS |
| `INTERNET_DEFAULT_PORT` | `0x0 (0)` | Scheme အလိုက် default |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hSession`** — internet session/connection/request ရဲ့ handle။ ရတဲ့နေရာ: WinHttpOpen။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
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



## Malicious usage

**Attacker view** — **Technique — C2 server ချိတ်ဆက်ခြင်း (MITRE ATT&CK T1071.001)။** `WinHttpConnect` က WinHTTP session ကနေ တိုက်ခိုက်သူရဲ့ C2 server ကို ချိတ်တဲ့ အဆင့်ပါ။ Domain ကို hardcode လုပ်ထားနိုင်သလို DGA နဲ့ ထုတ်ထားတဲ့ domain စာရင်းကို တစ်ခုချင်း စမ်းချိတ်တာလည်း ဖြစ်နိုင်တယ်။ IP address ကို တိုက်ရိုက်သုံးရင် DNS log မှာ ဘာမှ မပေါ်ဘဲ proxy စစ်ဆေးမှုကိုလည်း ကျော်နိုင်လို့ defender အတွက် ပိုခက်တယ်။

**Defender view** — Sysmon Event ID 22 (DNSQuery) မှာ DGA လို ကျပန်း domain အများကြီး fail ဖြစ်နေတာ၊ Event ID 3 (NetworkConnect) မှာ DNS မပါဘဲ IP ကို တိုက်ရိုက်ချိတ်နေတာ။ Firewall log မှာ မသိတဲ့ IP နဲ့ နိုင်ငံခြား hosting တွေကို စစ်ပါ။

Defense — IP တိုက်ရိုက် egress ကို ကန့်သတ်ပြီး DNS filtering နဲ့ domain reputation စစ်ဆေးမှုကို ဖွင့်ထားပါ။
