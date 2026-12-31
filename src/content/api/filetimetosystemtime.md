---
name: FileTimeToSystemTime
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  FILETIME ကိန်း (100ns ယူနစ်) ကို လူဖတ်လို့ရတဲ့ နှစ်/လ/ရက်/နာရီ SYSTEMTIME အဖြစ် ပြောင်းပေးတာ။
why_use: >-
  ဖိုင်ရဲ့ ပြင်ဆင်ချိန်၊ GetSystemTimeAsFileTime က ရတဲ့ အချိန်တွေကို screen ပေါ် ပြချင်တဲ့အခါ ဒါနဲ့ အရင်ပြောင်းရတယ်။
related: [SystemTimeToFileTime, GetSystemTimeAsFileTime, GetLocalTime, CompareFileTime]
pitfalls:
  - "ပြောင်းပြီးသား အချိန်က UTC ပဲ ရှိနေသေးတယ် — local အချိန် မဟုတ်သေးဘူး။ မြန်မာအချိန် ပြချင်ရင် FileTimeToLocalFileTime အရင်ခေါ်၊ ဒါမှမဟုတ် SystemTimeToTzSpecificLocalTime သုံး။"
  - "FILETIME က 1601 မတိုင်ခင် / အလွန်ကြီးနေရင် FALSE ကျတယ် (ERROR_INVALID_PARAMETER 87)။"
keywords: [convert, ပြောင်း, SYSTEMTIME, FILETIME]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FileTimeToSystemTime(
  const FILETIME *lpFileTime,
  LPSYSTEMTIME    lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileTime | <span class="sal sal-in">[in]</span> | const FILETIME* | ပြောင်းမယ့် FILETIME ရဲ့ လိပ်စာ |
| lpSystemTime | <span class="sal sal-out">[out]</span> | LPSYSTEMTIME | အဖြေ SYSTEMTIME ရေးပေးမယ့် နေရာ |

## Values

**[SYSTEMTIME field များ, FILETIME Values →](/gwapi/api/filetimetosystemtime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| `SYSTEMTIME` | နှစ်၊ လ၊ ရက်၊ နာရီ၊ မိနစ်၊ စက္ကန့်၊ millisecond ခွဲထားတဲ့ struct။ လူဖတ်ဖို့ လွယ်တယ်။ `wDayOfWeek` 0=တနင်္ဂနွေ … 6=စနေ |
| **UTC** | ကမ္ဘာလုံးဆိုင်ရာ စံအချိန်။ မြန်မာအချိန်က UTC+06:30။ ဖိုင်အချိန်တွေ သိမ်းရင် UTC နဲ့ သိမ်းမှ နိုင်ငံပြောင်းလည်း မမှားဘူး |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
FILETIME ft; GetSystemTimeAsFileTime(&ft);
SYSTEMTIME st;
if (FileTimeToSystemTime(&ft, &st))
    printf("%04u/%02u/%02u %02u:%02u:%02u UTC\n", st.wYear, st.wMonth,
           st.wDay, st.wHour, st.wMinute, st.wSecond);
```
