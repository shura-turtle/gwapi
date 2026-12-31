---
name: GetTimeZoneInformation
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်ရဲ့ timezone အချက်အလက် — UTC နဲ့ ဘယ်လောက်ကွာလဲ၊ နာမည်က ဘာလဲ၊ daylight saving ရှိလား ဆိုတာ ပေးတာ။
why_use: >-
  UTC ကနေ local ပြောင်းတဲ့ တွက်ချက်မှုကို ကိုယ်တိုင် လုပ်ချင်ရင်၊ ဒါမှမဟုတ် user ရဲ့ timezone ကို log/ပြချင်ရင် သုံးတယ်။
related: [GetLocalTime, GetSystemTimeAsFileTime, FileTimeToSystemTime]
pitfalls:
  - "Bias လက္ခဏာ ပြောင်းပြန်ဖြစ်နေတယ် — UTC+06:30 (မြန်မာ) ဆို Bias က -390။ Local = UTC - Bias လို့ မှတ်။"
  - "Return တန်ဖိုးက BOOL မဟုတ်ဘူး။ TIME_ZONE_ID_INVALID (0xFFFFFFFF) မှ ကျတာ၊ 0 က အောင်မြင်တာ ဖြစ်နိုင်တယ်။"
  - "Dynamic DST စည်းမျဉ်းအသစ်တွေ လိုရင် GetDynamicTimeZoneInformation သုံး။"
keywords: [timezone, UTC, Bias, DST]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetTimeZoneInformation(
  LPTIME_ZONE_INFORMATION lpTimeZoneInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpTimeZoneInformation | <span class="sal sal-out">[out]</span> | LPTIME_ZONE_INFORMATION | အဖြေ struct ရေးပေးမယ့် နေရာ |

## Values

**[Return, TIME_ZONE_INFORMATION field များ Values →](/gwapi/api/gettimezoneinformation/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Timezone** | နေရာအလိုက် နာရီကွာဟမှု စည်းမျဉ်း။ မြန်မာ = UTC+06:30 |
| **DST** | Daylight Saving Time — နွေရာသီမှာ နာရီ တစ်နာရီ ရှေ့တိုးတဲ့ စနစ်။ မြန်မာမှာ မရှိဘူး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

`TIME_ZONE_ID_UNKNOWN/STANDARD/DAYLIGHT` တစ်ခုခု ပြန်တယ်။ ကျရင် `TIME_ZONE_ID_INVALID` + `GetLastError()`။

## Example

```c
TIME_ZONE_INFORMATION tzi;
DWORD r = GetTimeZoneInformation(&tzi);
if (r != TIME_ZONE_ID_INVALID)
    printf("bias=%ld name=%ls id=%lu\n", tzi.Bias, tzi.StandardName, r);
/* မြန်မာ: bias=-390 */
```
