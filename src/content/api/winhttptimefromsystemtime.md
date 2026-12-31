---
name: WinHttpTimeFromSystemTime
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  SYSTEMTIME ကို HTTP date စာသား (RFC 1123 ပုံစံ) ပြောင်းတာ — ဥပမာ `Sun, 06 Nov 1994 08:49:37 GMT`။
why_use: >-
  If-Modified-Since / Expires လို header တွေအတွက် ရက်စွဲ စာသား ဆောက်ဖို့။
related: [WinHttpTimeToSystemTime, WinHttpAddRequestHeaders]
pitfalls:
  - "အချိန်က GMT (UTC) ဖြစ်ရတယ် — local time ပေးရင် လွဲတယ်။"
  - "Buffer က အနည်းဆုံး `WINHTTP_TIME_FORMAT_BUFSIZE` (62) လုံး ရှိရတယ်။"
keywords: [winhttp, http date, gmt]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpTimeFromSystemTime(
  const SYSTEMTIME *pst,
  LPWSTR            pwszTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pst | <span class="sal sal-in">[in]</span> | SYSTEMTIME | ပြောင်းမယ့် SYSTEMTIME struct ရဲ့ လိပ်စာ (GMT) |
| pwszTime | <span class="sal sal-out">[out]</span> | LPWSTR | HTTP date စာသားကို လက်ခံမယ့် buffer — API က ဒီထဲ ရေးပေးတယ် (အနည်းဆုံး 62 လုံး) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWSTR` | Unicode စာသား ရေးထည့်လို့ရတဲ့ buffer ရဲ့ လိပ်စာ။ API က ဒီထဲကို စာသား ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `SYSTEMTIME` | နှစ်/လ/ရက်/နာရီ စသည် အပိုင်းလိုက် ခွဲထားတဲ့ ရက်စွဲ-အချိန် struct (ဒေသစံတော်ချိန် မဟုတ်၊ ပေးတဲ့အတိုင်း) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
SYSTEMTIME st; GetSystemTime(&st);
WCHAR buf[WINHTTP_TIME_FORMAT_BUFSIZE];
WinHttpTimeFromSystemTime(&st, buf);
```
