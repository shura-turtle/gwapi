---
name: WinHttpGetProxyForUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  URL တစ်ခုအတွက် ဘယ် proxy သုံးရမလဲ auto-proxy (PAC/WPAD) နဲ့ ရှာတာ။
why_use: >-
  Enterprise network မှာ PAC script အလိုက် proxy ရွေးဖို့။
related: [WinHttpGetIEProxyConfigForCurrentUser, WinHttpDetectAutoProxyConfigUrl, WinHttpOpen]
pitfalls:
  - "ရလာတဲ့ WINHTTP_PROXY_INFO ရဲ့ စာသားတွေကို GlobalFree နဲ့ လွှတ်ရတယ်။"
  - "PAC script download/run က ကြာနိုင်တယ် — UI thread မှာ မခေါ်နဲ့။"
keywords: [winhttp, proxy ရှာ, pac, wpad]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetProxyForUrl(
  HINTERNET                hSession,
  LPCWSTR                  lpcwszUrl,
  WINHTTP_AUTOPROXY_OPTIONS *pAutoProxyOptions,
  WINHTTP_PROXY_INFO       *pProxyInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle — WinHttpOpen ကရတာ |
| lpcwszUrl | <span class="sal sal-in">[in]</span> | LPCWSTR | Proxy ရှာမယ့် URL စာသား |
| pAutoProxyOptions | <span class="sal sal-in">[in]</span> | WINHTTP_AUTOPROXY_OPTIONS | Auto-proxy option struct ရဲ့ လိပ်စာ (dwFlags စသည်) |
| pProxyInfo | <span class="sal sal-in">[in]</span> | WINHTTP_PROXY_INFO | Proxy အချက်အလက်ကို လက်ခံရရှိမယ့် struct ရဲ့ လိပ်စာ — API က ဒီထဲ ရေးပေးတယ် |

## Values

**[WINHTTP_AUTOPROXY_* / WINHTTP_AUTO_DETECT_TYPE_* Values →](/gwapi/api/winhttpgetproxyforurl/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `WINHTTP_PROXY_INFO` | Proxy အချက်အလက် struct — dwAccessType၊ lpszProxy၊ lpszProxyBypass ပါတယ်။ စာသားတွေကို GlobalFree နဲ့ လွှတ်ရတယ် |
| `WINHTTP_AUTOPROXY_OPTIONS` | Auto-proxy (PAC/WPAD) ရှာဖို့ option struct — dwFlags၊ dwAutoDetectFlags၊ lpszAutoConfigUrl စသည် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WINHTTP_AUTOPROXY_OPTIONS opt = {0};
opt.dwFlags = WINHTTP_AUTOPROXY_AUTO_DETECT;
opt.dwAutoDetectFlags = WINHTTP_AUTO_DETECT_TYPE_DHCP |
                        WINHTTP_AUTO_DETECT_TYPE_DNS_A;
WINHTTP_PROXY_INFO info = {0};
WinHttpGetProxyForUrl(session, L"https://example.com/", &opt, &info);
```

## Malicious usage

**Attacker view** — **Technique — Proxy evasion / WPAD abuse (MITRE ATT&CK T1090)။** Malware က enterprise proxy ကို ဖြတ်ပြီး ထွက်ဖို့ ဒါနဲ့ proxy ရှာတတ်သလို၊ WPAD ကို အဆိပ်ခတ်ထားရင် traffic က တိုက်ခိုက်သူ proxy ဆီ ရောက်သွားနိုင်တယ်။

**Defender view** — WPAD/DHCP/DNS မှာ မသိတဲ့ PAC URL၊ proxy setting ရုတ်တရက် ပြောင်းတာ။

Defense — WPAD ကို ပိတ်/ထိန်းချုပ်ပြီး PAC URL ကို GPO နဲ့ သတ်မှတ်ပါ။
