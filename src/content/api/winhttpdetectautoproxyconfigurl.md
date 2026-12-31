---
name: WinHttpDetectAutoProxyConfigUrl
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows Vista+
summary: >-
  WPAD နဲ့ PAC script URL ကို အလိုအလျောက် ရှာတာ (DHCP/DNS)။
why_use: >-
  Proxy auto-config URL ကို ကိုယ်တိုင် ရှာချင်ရင်။ ပုံမှန်ဆိုရင် GetProxyForUrl က ဒါကို အတွင်းမှာ လုပ်ပေးတယ်။
related: [WinHttpGetProxyForUrl]
pitfalls:
  - "ရလာတဲ့ URL စာသားကို GlobalFree နဲ့ လွှတ်ရတယ်။"
  - "Network ပြောင်းရင် PAC URL လည်း ပြောင်းနိုင်တယ် — cache အကြာကြီး မထားနဲ့။"
keywords: [winhttp, wpad, pac url]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpDetectAutoProxyConfigUrl(
  DWORD  dwAutoDetectFlags,
  LPWSTR *ppwszAutoConfigUrl
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwAutoDetectFlags | <span class="sal sal-in">[in]</span> | DWORD | ရှာနည်း — `WINHTTP_AUTO_DETECT_TYPE_DHCP` / `WINHTTP_AUTO_DETECT_TYPE_DNS_A`။ Values page ကြည့် |
| ppwszAutoConfigUrl | <span class="sal sal-out">[out]</span> | LPWSTR* | PAC URL စာသားရဲ့ လိပ်စာကို လက်ခံရရှိမယ့် pointer ရဲ့ လိပ်စာ — API က စာသားကို ဆောက်ပေးတယ် |

## Values

**[dwAutoDetectFlags — WINHTTP_AUTO_DETECT_TYPE_* Values →](/gwapi/api/winhttpdetectautoproxyconfigurl/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ရေးထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲကို စာသား ရေးပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
LPWSTR pac = NULL;
if (WinHttpDetectAutoProxyConfigUrl(
        WINHTTP_AUTO_DETECT_TYPE_DHCP |
        WINHTTP_AUTO_DETECT_TYPE_DNS_A, &pac)) {
    /* pac သုံး */ GlobalFree(pac);
}
```

## Malicious usage

**Attacker view** — **Technique — WPAD poisoning။** တိုက်ခိုက်သူက DHCP/DNS မှာ PAC URL အတု ပေးထားရင် traffic အကုန် သူ့ proxy ကို ဖြတ်သွားနိုင်တယ်။

**Defender view** — မသိတဲ့ PAC URL၊ wpad DNS query တွေကို စစ်ပါ။

Defense — WPAD ပိတ်ပြီး PAC URL ကို GPO နဲ့ သတ်မှတ်ပါ။
