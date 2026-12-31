---
name: GetLocalTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  အခုအချိန်ကို ကိုယ့်နေရာ အချိန် (local time) နဲ့ နှစ်/လ/ရက်/နာရီ ခွဲပြီး ပေးတာ။
why_use: >-
  User ကို နာရီ/ရက်စွဲ ပြဖို့ အလွယ်ဆုံး နည်းပဲ။ Timezone ပြောင်းပေးတာကို Windows က လုပ်ပေးပြီးသား။
related: [GetSystemTimeAsFileTime, SetLocalTime, GetTimeZoneInformation]
pitfalls:
  - "သိမ်းဖို့/နှိုင်းဖို့ မသုံးနဲ့ — timezone ပြောင်းရင်၊ DST ရှိတဲ့ နိုင်ငံမှာ နာရီရွှေ့ရင် တန်ဖိုး ခုန်သွားတယ်။ သိမ်းဖို့ဆို UTC FILETIME သုံး။"
  - "ကြာချိန် တိုင်းဖို့ မသုံးနဲ့ — user က နာရီပြောင်းလိုက်ရင် ကြာချိန် မှားသွားမယ်။ GetTickCount64 / QueryPerformanceCounter သုံး။"
keywords: [local time, နာရီ, ရက်စွဲ, အချိန်]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetLocalTime(
  LPSYSTEMTIME lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-out">[out]</span> | LPSYSTEMTIME | အဖြေ SYSTEMTIME ရေးပေးမယ့် နေရာ |

## Values

**[SYSTEMTIME field များ, FILETIME Values →](/gwapi/api/getlocaltime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SYSTEMTIME` | နှစ်၊ လ၊ ရက်၊ နာရီ၊ မိနစ်၊ စက္ကန့်၊ millisecond ခွဲထားတဲ့ struct။ လူဖတ်ဖို့ လွယ်တယ်။ `wDayOfWeek` 0=တနင်္ဂနွေ … 6=စနေ |
| **Local time** | ကိုယ့်စက်မှာ သတ်မှတ်ထားတဲ့ timezone အချိန်။ မြန်မာဆို UTC+06:30 |
| `VOID` | ဘာမှ ပြန်မပေးဘူး၊ မကျဘူး |

## Return value

ဘာမှ ပြန်မပေးဘူး (void)။ မကျဘူး။

## Example

```c
SYSTEMTIME st;
GetLocalTime(&st);
printf("%04u-%02u-%02u %02u:%02u:%02u\n", st.wYear, st.wMonth,
       st.wDay, st.wHour, st.wMinute, st.wSecond);
```
