---
name: SystemTimeToFileTime
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  နှစ်/လ/ရက်/နာရီ SYSTEMTIME ကို FILETIME ကိန်းအဖြစ် ပြောင်းပေးတာ။ FileTimeToSystemTime ရဲ့ ပြောင်းပြန်။
why_use: >-
  ရက်စွဲ တစ်ခုကို ဖိုင်အချိန်နဲ့ နှိုင်းယှဉ်ချင်ရင်၊ ဒါမှမဟုတ် SetFileTime နဲ့ ဖိုင်အချိန် သတ်မှတ်ချင်ရင် အရင် ဒါနဲ့ ပြောင်းရတယ်။
related: [FileTimeToSystemTime, GetSystemTimeAsFileTime, CompareFileTime]
pitfalls:
  - "Input ကို UTC လို့ သဘောထားတယ်။ Local အချိန် ထည့်ပေးလိုက်ရင် အဖြေ နာရီတွေ လွဲနေမယ်။"
  - "wDayOfWeek ကို ထည့်စရာမလိုဘူး — Windows က ကိုယ်တိုင် တွက်တယ်။ မှားထည့်ထားလည်း လျစ်လျူရှုတယ်။"
  - "မရှိတဲ့ ရက်စွဲ (ဥပမာ Feb 30) ပေးရင် FALSE ကျတယ်။"
keywords: [convert, ပြောင်း, SYSTEMTIME, FILETIME]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SystemTimeToFileTime(
  const SYSTEMTIME *lpSystemTime,
  LPFILETIME        lpFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-in">[in]</span> | const SYSTEMTIME* | ပြောင်းမယ့် SYSTEMTIME (UTC လို့ သဘောထား) |
| lpFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | အဖြေ FILETIME ရေးပေးမယ့် နေရာ |

## Values

**[SYSTEMTIME field များ, FILETIME Values →](/gwapi/api/systemtimetofiletime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| `SYSTEMTIME` | နှစ်၊ လ၊ ရက်၊ နာရီ၊ မိနစ်၊ စက္ကန့်၊ millisecond ခွဲထားတဲ့ struct။ လူဖတ်ဖို့ လွယ်တယ်။ `wDayOfWeek` 0=တနင်္ဂနွေ … 6=စနေ |
| **UTC** | ကမ္ဘာလုံးဆိုင်ရာ စံအချိန်။ မြန်မာအချိန်က UTC+06:30။ ဖိုင်အချိန်တွေ သိမ်းရင် UTC နဲ့ သိမ်းမှ နိုင်ငံပြောင်းလည်း မမှားဘူး |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()` (များသောအားဖြင့် 87)။

## Example

```c
SYSTEMTIME st = {2026, 12, 0, 30, 12, 0, 0, 0}; /* 2026-12-30 12:00 UTC */
FILETIME ft;
if (SystemTimeToFileTime(&st, &ft))
    printf("low=%lu high=%lu\n", ft.dwLowDateTime, ft.dwHighDateTime);
```
