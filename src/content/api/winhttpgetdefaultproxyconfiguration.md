---
name: WinHttpGetDefaultProxyConfiguration
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  စက်တစ်ခုလုံးရဲ့ default WinHTTP proxy setting (netsh winhttp နဲ့ သတ်မှတ်ထားတာ) ကို ဖတ်တာ။
why_use: >-
  Service တွေက သုံးမယ့် default proxy ကို စစ်ဖို့။
related: [WinHttpOpen, WinHttpGetIEProxyConfigForCurrentUser]
pitfalls:
  - "ဒါက IE user setting မဟုတ်ဘူး — machine default (WinHttpSetDefaultProxyConfiguration / netsh)။"
  - "ရလာတဲ့ စာသားတွေကို GlobalFree နဲ့ လွှတ်ရတယ်။"
keywords: [winhttp, default proxy, netsh]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetDefaultProxyConfiguration(
  WINHTTP_PROXY_INFO *pProxyInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pProxyInfo | <span class="sal sal-in">[in]</span> | WINHTTP_PROXY_INFO | Proxy အချက်အလက်ကို လက်ခံရရှိမယ့် struct ရဲ့ လိပ်စာ — API က ဒီထဲ ရေးပေးတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `WINHTTP_PROXY_INFO` | Proxy အချက်အလက် struct — dwAccessType၊ lpszProxy၊ lpszProxyBypass ပါတယ်။ စာသားတွေကို GlobalFree နဲ့ လွှတ်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WINHTTP_PROXY_INFO info = {0};
WinHttpGetDefaultProxyConfiguration(&info);
```
