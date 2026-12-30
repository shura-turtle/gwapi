---
name: WinHttpOpen
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  WinHTTP session စဖွင့်တာ။ WinINet နဲ့ ပုံစံတူပေမယ့် service တွေအတွက် ဆောက်ထားတာ — user profile / IE setting နဲ့ မချည်ဘူး။
why_use: >-
  Windows service, SYSTEM account, server-side program တွေက HTTP ပို့ချင်ရင် ဒါသုံး။ Desktop app အလွယ်ဆိုရင် WinINet လည်းရတယ်။
related: [WinHttpConnect, InternetOpenW]
pitfalls:
  - "WinINet နဲ့ မရောနဲ့ — WinHTTP က service အတွက်၊ WinINet က desktop user အတွက်။ Handle ပိတ်တာက WinHttpCloseHandle။"
keywords: [winhttp, service http, session]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET WinHttpOpen(
  LPCWSTR pszAgentW,
  DWORD   dwAccessType,
  LPCWSTR pszProxyW,
  LPCWSTR pszProxyBypassW,
  DWORD   dwFlags
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| pszAgentW | LPCWSTR | User-Agent စာသား |
| dwAccessType | DWORD | ပုံမှန် `WINHTTP_ACCESS_TYPE_DEFAULT_PROXY` ဒါမှမဟုတ် `WINHTTP_ACCESS_TYPE_NO_PROXY` |
| pszProxyW | LPCWSTR | ပုံမှန် `WINHTTP_NO_PROXY_NAME` (NULL) |
| pszProxyBypassW | LPCWSTR | ပုံမှန် `WINHTTP_NO_PROXY_BYPASS` (NULL) |
| dwFlags | DWORD | Async လိုရင် `WINHTTP_FLAG_ASYNC`၊ ပုံမှန် `0` |

## တန်ဖိုးများ

**[dwAccessType, dwFlags တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/winhttpopen/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ လက်မှတ်နံပါတ်။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် session handle၊ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
HINTERNET h = WinHttpOpen(L"gwapi/1.0",
    WINHTTP_ACCESS_TYPE_DEFAULT_PROXY,
    WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0);
if (!h) printf("fail: %lu\n", GetLastError());
```



## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001)။** `WinHttpOpen` က WinHTTP session စတဲ့ function ဖြစ်ပြီး service တွေနဲ့ background process တွေအတွက် ဒီဇိုင်းလုပ်ထားတာမို့ malware က user login မဝင်ထားချိန်မှာပါ C2 ချိတ်နိုင်တယ်။ WinINet နဲ့ မတူတာက proxy setting ကို browser ကနေ အလိုအလျောက် မယူဘဲ ကိုယ်တိုင် သတ်မှတ်ရတယ် — ဒါကြောင့် တိုက်ခိုက်သူက proxy ကို ကျော်ပြီး တိုက်ရိုက်ထွက်ဖို့ ကြိုးစားတာလည်း ဖြစ်နိုင်တယ်။ User-Agent ကိုလည်း ဟန်ဆောင်ထားနိုင်တယ်။

**Defender detection:** Proxy ကို ကျော်ပြီး တိုက်ရိုက်အပြင်ထွက်တဲ့ connection တွေကို Sysmon Event ID 3 (NetworkConnect) နဲ့ firewall log မှာ ရှာပါ။ Service process ဒါမှမဟုတ် system process လို ဟန်ဆောင်ထားတဲ့ binary က web traffic ထုတ်နေရင် သံသယရှိရမယ်။

ကာကွယ်ရန် — တိုက်ရိုက် egress ကို firewall မှာ ပိတ်ပြီး proxy ကိုသာ ဖြတ်ခွင့်ပေးထားပါ။
