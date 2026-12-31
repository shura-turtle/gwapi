---
name: WinHttpTimeToSystemTime
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  HTTP date စာသားကို SYSTEMTIME ပြန်ပြောင်းတာ — TimeFromSystemTime ရဲ့ ပြောင်းပြန်။
why_use: >-
  Server ရဲ့ Date / Last-Modified header ကို ရက်စွဲအဖြစ် ဖတ်ဖို့။
related: [WinHttpTimeFromSystemTime, WinHttpQueryHeaders]
pitfalls:
  - "ရလာတဲ့ အချိန်က GMT — local ပြောင်းချင်ရင် သီးခြား ပြောင်းရတယ်။"
keywords: [winhttp, http date, parse]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpTimeToSystemTime(
  LPCWSTR    pwszTime,
  SYSTEMTIME *pst
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pwszTime | <span class="sal sal-in">[in]</span> | LPCWSTR | HTTP date စာသား |
| pst | <span class="sal sal-in">[in]</span> | SYSTEMTIME | ရက်စွဲကို လက်ခံရရှိမယ့် SYSTEMTIME struct ရဲ့ လိပ်စာ — API က ဒီထဲ ရေးပေးတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `SYSTEMTIME` | နှစ်/လ/ရက်/နာရီ စသည် အပိုင်းလိုက် ခွဲထားတဲ့ ရက်စွဲ-အချိန် struct (ဒေသစံတော်ချိန် မဟုတ်၊ ပေးတဲ့အတိုင်း) |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
SYSTEMTIME st;
WinHttpTimeToSystemTime(L"Sun, 06 Nov 1994 08:49:37 GMT", &st);
```
