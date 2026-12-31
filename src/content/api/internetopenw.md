---
name: InternetOpenW
dll: wininet.dll
header: wininet.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  WinINet session စဖွင့်တာ။ HTTP/FTP ကို browser လိုမျိုး အလွယ်သုံးဖို့ API အစုရဲ့ ပထမအဆင့်။
why_use: >-
  Desktop app က HTTP request အလွယ်ပို့ချင်ရင် သုံးတယ်။ ဒါပေမယ့် Windows service ထဲမှာ မသုံးသင့်ဘူး — WinINet က user တစ်ယောက်ချင်းစီရဲ့ IE setting တွေနဲ့ ချည်ထားလို့။ Service ဆိုရင် WinHTTP သုံး။
related: [InternetConnectW, WinHttpOpen]
pitfalls:
  - "WinINet ကို service / SYSTEM account အောက်မှာ မသုံးနဲ့ — proxy setting, cache တွေက user profile နဲ့ ချည်နေတယ်။ Service အတွက် WinHttpOpen သုံး။"
  - "ပြီးရင် InternetCloseHandle နဲ့ ပိတ်ရတယ်။"
keywords: [wininet, http အလွယ်, internetopen]
last_updated: "2026-12-30"
---

## Prototype

```c
HINTERNET InternetOpenW(
  LPCWSTR lpszAgent,
  DWORD   dwAccessType,
  LPCWSTR lpszProxy,
  LPCWSTR lpszProxyBypass,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszAgent | <span class="sal sal-in">[in]</span> | LPCWSTR | User-Agent စာသား။ ဥပမာ `L"gwapi/1.0"` |
| dwAccessType | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `INTERNET_OPEN_TYPE_PRECONFIG` — system proxy setting သုံး |
| lpszProxy | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Proxy သီးသန့်ပေးချင်မှ။ ပုံမှန် `NULL` |
| lpszProxyBypass | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | ပုံမှန် `NULL` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |

## Values

**[dwAccessType, dwFlags Values →](/gwapi/api/internetopenw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `HINTERNET` | WinINet/WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် InternetCloseHandle / WinHttpCloseHandle |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `HINTERNET` handle၊ ကျရင် `NULL` + `GetLastError()` (WinINet က Winsock မဟုတ်လို့ GetLastError ပဲ)။

## Example

```c
HINTERNET h = InternetOpenW(L"gwapi/1.0",
    INTERNET_OPEN_TYPE_PRECONFIG, NULL, NULL, 0);
if (!h) printf("fail: %lu\n", GetLastError());
```



## Malicious usage

**Attacker view** — **Technique — C2 Over Web Protocols (MITRE ATT&CK T1071.001)။** `InternetOpenW` က WinINet session စတဲ့ function ဖြစ်ပြီး malware တွေက HTTP/HTTPS C2 အတွက် WinINet ကို အလွန်သုံးကြတယ်၊ ဘာလို့လဲဆိုတော့ browser လိုပဲ proxy setting တွေကို အလိုအလျောက် လိုက်နာလို့ ကုမ္ပဏီ network ထဲမှာလည်း အပြင်ထွက်လို့ ရတတ်လို့ပါ။ User-Agent string ကို ကိုယ်ကြိုက်တာ ထားနိုင်လို့ ပုံမှန် browser လို ဟန်ဆောင်နိုင်တယ်။ ဒီ function က session စရုံပဲ ရှိသေးပြီး တကယ့် အန္တရာယ်က နောက်က request တွေမှာပါ။

**Defender view** — Proxy log မှာ ပုံမှန်မဟုတ်တဲ့ User-Agent၊ browser မဟုတ်တဲ့ process က HTTP request ပို့နေတာ။ Sysmon Event ID 3 (NetworkConnect) မှာ process နာမည်နဲ့ destination ကို တွဲကြည့်ပါ။

Defense — proxy authentication နဲ့ User-Agent / process အလိုက် စစ်ဆေးမှုကို ဖွင့်ထားပြီး browser မဟုတ်တဲ့ process ရဲ့ web traffic ကို စောင့်ကြည့်ပါ။
