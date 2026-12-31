---
name: WinHttpSetTimeouts
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Timeout လေးမျိုး (resolve/connect/send/receive) ကို တစ်ခါတည်း သတ်မှတ်တာ — millisecond နဲ့။
why_use: >-
  ချိတ်ဆက်မှု ကြာနေရင် program မပိတ်မိအောင် ထိန်းဖို့။
related: [WinHttpSetOption, WinHttpOpen]
pitfalls:
  - "0 ပေးရင် timeout မရှိ (အဆုံးမရှိ စောင့်) — သတိထား။"
  - "Session မှာသတ်မှတ်ရင် နောက် request တွေအထိ သက်ရောက်တယ်။"
keywords: [winhttp, timeout]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetTimeouts(
  HINTERNET hInternet,
  int       nResolveTimeout,
  int       nConnectTimeout,
  int       nSendTimeout,
  int       nReceiveTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle (ပုံမှန်) |
| nResolveTimeout | <span class="sal sal-in">[in]</span> | int | DNS resolve timeout (ms) |
| nConnectTimeout | <span class="sal sal-in">[in]</span> | int | TCP connect timeout (ms) |
| nSendTimeout | <span class="sal sal-in">[in]</span> | int | Request ပို့တဲ့ timeout (ms) |
| nReceiveTimeout | <span class="sal sal-in">[in]</span> | int | Response လက်ခံတဲ့ timeout (ms) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpSetTimeouts(session, 5000, 5000, 10000, 10000);
```
