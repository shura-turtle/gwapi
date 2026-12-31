---
name: WinHttpResetAutoProxy
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows 8+
summary: >-
  Auto-proxy cache/state ကို reset လုပ်တာ — network ပြောင်းသွားရင် proxy ကို အသစ်ပြန်ရှာခိုင်းဖို့။
why_use: >-
  Laptop network ပြောင်းပြီးနောက် proxy အဟောင်း ကျန်နေတဲ့ ပြဿနာ ဖြေရှင်းဖို့။
related: [WinHttpGetProxyForUrl, WinHttpDetectAutoProxyConfigUrl]
pitfalls:
  - "Session handle လိုတယ် — session မရှိရင် အရင် WinHttpOpen လုပ်။"
  - "Flag အလိုက် cache ပဲ ရှင်းတာ၊ state အကုန် reset လုပ်တာ ကွာတယ်။ Values page ကြည့်။"
keywords: [winhttp, proxy reset, cache]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpResetAutoProxy(
  HINTERNET hSession,
  DWORD     dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSession | <span class="sal sal-in">[in]</span> | HINTERNET | Session handle — WinHttpOpen ကရတာ |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Reset အမျိုးအစား — `WINHTTP_RESET_*`။ Values page ကြည့် |

## Values

**[dwFlags — WINHTTP_RESET_* Values →](/gwapi/api/winhttpresetautoproxy/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpResetAutoProxy(session, WINHTTP_RESET_ALL);
```
