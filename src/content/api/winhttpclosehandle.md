---
name: WinHttpCloseHandle
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  WinHTTP handle (session/connection/request) ကို ပိတ်တာ။ CloseHandle နဲ့ မပိတ်ရဘူး။
why_use: >-
  Handle leak မဖြစ်အောင် သုံးပြီးတိုင်း ပိတ်ဖို့ — request → connection → session အစဉ်လိုက်။
related: [WinHttpOpen, WinHttpConnect, WinHttpOpenRequest]
pitfalls:
  - "ပိတ်ပြီးသား handle ကို ထပ်သုံးရင် crash / error ကျတယ် — ပိတ်ပြီးရင် NULL ထားခဲ့။"
  - "Parent handle ပိတ်ရင် child တွေ အလုပ်မလုပ်တော့ဘူး။"
keywords: [winhttp, handle ပိတ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCloseHandle(
  HINTERNET hInternet
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInternet | <span class="sal sal-in">[in]</span> | HINTERNET | ပိတ်မယ့် WinHTTP handle |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpCloseHandle(req);
WinHttpCloseHandle(conn);
WinHttpCloseHandle(session);
```
