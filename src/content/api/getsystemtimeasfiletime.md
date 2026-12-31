---
name: GetSystemTimeAsFileTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  အခုအချိန် (UTC) ကို FILETIME ပုံစံနဲ့ ပေးတာ။ နှစ်/လ/ရက် ခွဲမပြဘူး၊ ကိန်းတစ်ခုတည်း အနေနဲ့ ပေးတယ်။
why_use: >-
  အချိန်ကို သိမ်းဖို့၊ နှိုင်းယှဉ်ဖို့၊ ဖိုင်အချိန်နဲ့ တိုက်စစ်ဖို့ အကောင်းဆုံးပုံစံပဲ။ လူပြဖို့ဆိုရင် FileTimeToSystemTime နဲ့ ပြောင်းပြီးမှ ပြ။
related: [FileTimeToSystemTime, GetLocalTime, CompareFileTime, GetTickCount64]
pitfalls:
  - "ဒါက UTC အချိန်၊ မြန်မာအချိန် မဟုတ်ဘူး။ ၆ နာရီခွဲ ကွာနေလို့ တိုက်ရိုက်ပြရင် မှားမယ်။"
  - "တိကျမှုက 100ns ယူနစ်နဲ့ ပြပေမယ့် တကယ့် clock က ~15ms လောက်မှ တစ်ခါ update ဖြစ်တတ်တယ်။ ကြာချိန် တိုင်းဖို့ဆို QueryPerformanceCounter သုံး။"
  - "System နာရီကို user က ပြောင်းလိုက်ရင် ဒီတန်ဖိုးလည်း လိုက်ပြောင်းတယ် — နောက်ပြန်လည်း သွားနိုင်တယ်။"
keywords: [UTC, အချိန်, FILETIME, now]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID GetSystemTimeAsFileTime(
  LPFILETIME lpSystemTimeAsFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTimeAsFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | အဖြေ FILETIME ရေးပေးမယ့် struct ရဲ့ လိပ်စာ |

## Values

**[SYSTEMTIME field များ, FILETIME Values →](/gwapi/api/getsystemtimeasfiletime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| **UTC** | ကမ္ဘာလုံးဆိုင်ရာ စံအချိန်။ မြန်မာအချိန်က UTC+06:30။ ဖိုင်အချိန်တွေ သိမ်းရင် UTC နဲ့ သိမ်းမှ နိုင်ငံပြောင်းလည်း မမှားဘူး |
| `VOID` | ဘာမှ ပြန်မပေးဘူး။ ဒီ API က မကျဘူး |

## Return value

ဘာမှ ပြန်မပေးဘူး (void)။ မကျတဲ့ API — parameter မှန်ရင် အမြဲ အဖြေရတယ်။

## Example

```c
FILETIME ft;
GetSystemTimeAsFileTime(&ft);
SYSTEMTIME st;
FileTimeToSystemTime(&ft, &st);
printf("%04u-%02u-%02u %02u:%02u UTC\n",
       st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute);
```
