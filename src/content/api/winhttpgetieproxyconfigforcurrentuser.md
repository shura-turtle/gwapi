---
name: WinHttpGetIEProxyConfigForCurrentUser
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  လက်ရှိ user ရဲ့ IE/WinINet proxy setting ကို ဖတ်တာ — WinHTTP က အလိုအလျောက် မယူလို့ ကိုယ်တိုင် ယူရတယ်။
why_use: >-
  Desktop app က browser proxy setting ကို လိုက်သုံးချင်ရင်။ Service မှာတော့ user မရှိလို့ အလုပ်မလုပ်တတ်ဘူး။
related: [WinHttpGetProxyForUrl, WinHttpOpen]
pitfalls:
  - "ရလာတဲ့ စာသားတွေကို GlobalFree နဲ့ လွှတ်ရတယ်။"
  - "SYSTEM service မှာ ခေါ်ရင် user profile မရှိလို့ ကျတတ်တယ်။"
keywords: [winhttp, ie proxy, browser setting]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpGetIEProxyConfigForCurrentUser(
  WINHTTP_CURRENT_USER_IE_PROXY_CONFIG *pProxyConfig
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pProxyConfig | <span class="sal sal-in">[in]</span> | WINHTTP_CURRENT_USER_IE_PROXY_CONFIG | Proxy setting ကို လက်ခံရရှိမယ့် struct ရဲ့ လိပ်စာ — API က ဒီထဲ ရေးပေးတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `WINHTTP_CURRENT_USER_IE_PROXY_CONFIG` | လက်ရှိ user ရဲ့ IE/WinINet proxy setting struct — fAutoDetect၊ lpszAutoConfigUrl၊ lpszProxy၊ lpszProxyBypass |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WINHTTP_CURRENT_USER_IE_PROXY_CONFIG cfg = {0};
if (WinHttpGetIEProxyConfigForCurrentUser(&cfg)) {
    /* cfg.lpszProxy စသည် သုံး၊ ပြီးရင် GlobalFree */
}
```

## Malicious usage

**Attacker view** — **Technique — Proxy-aware C2။** Malware က user ရဲ့ proxy setting ကို ဖတ်ပြီး အဲဒီ proxy ကို ဖြတ်ထွက်ရင် firewall log မှာ ပုံမှန် browser traffic လို ထင်ရတယ်။

**Defender view** — Browser မဟုတ်တဲ့ process က proxy ဖြတ်ပြီး မသိတဲ့ host ကို ချိတ်တာ။

Defense — proxy log မှာ process/User-Agent ကို စစ်ပါ။
