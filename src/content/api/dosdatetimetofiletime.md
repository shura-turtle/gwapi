---
name: DosDateTimeToFileTime
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  ခေတ်ဟောင်း DOS ရက်စွဲ/အချိန် (16-bit နှစ်ခု) ကို FILETIME အဖြစ် ပြောင်းပေးတာ။ ZIP ဖိုင်တွေထဲမှာ ဒီပုံစံ သုံးတယ်။
why_use: >-
  ZIP archive၊ FAT filesystem က ရက်စွဲတွေကို ဖတ်တဲ့အခါ ဒီပုံစံနဲ့ တွေ့ရတယ်။ ခေတ်သစ် code မှာ ကိုယ်တိုင် သုံးစရာ နည်းတယ်၊ ဖတ်ဖို့ပဲ လိုတတ်တယ်။
related: [FileTimeToSystemTime, SystemTimeToFileTime, CompareFileTime]
pitfalls:
  - "DOS အချိန်က local အချိန်လို့ သဘောထားပြီး FILETIME (UTC) ကို ပြောင်းတယ် — timezone မှတ်ချက် မပါလို့ နေရာပြောင်းရင် အချိန် လွဲတတ်တယ်။"
  - "စက္ကန့်က 2 စက္ကန့် တစ်ဆင့်ပဲ ရတယ် (0,2,4...)။ ထူးဆန်းတဲ့ စက္ကန့် တွေ့ရင် ဒါကြောင့်ပဲ။"
  - "နှစ်က 1980 ကနေ စတွက်တယ်၊ 2107 အထိပဲ ရတယ်။"
keywords: [DOS date, ZIP, FAT, ခေတ်ဟောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DosDateTimeToFileTime(
  WORD      wFatDate,
  WORD      wFatTime,
  LPFILETIME lpFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wFatDate | <span class="sal sal-in">[in]</span> | WORD | DOS ရက်စွဲ 16-bit |
| wFatTime | <span class="sal sal-in">[in]</span> | WORD | DOS အချိန် 16-bit |
| lpFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | အဖြေ FILETIME ရေးပေးမယ့် နေရာ |

## Values

**[DOS ရက်စွဲ bit ခွဲပုံ, DOS အချိန် bit ခွဲပုံ Values →](/gwapi/api/dosdatetimetofiletime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| `WORD` | 16-bit အပေါင်းကိန်း (0 – 65,535) |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WORD dosDate = 0x5C7E, dosTime = 0x6000; /* ZIP က ရလာတာ */
FILETIME ft;
if (DosDateTimeToFileTime(dosDate, dosTime, &ft)) {
    SYSTEMTIME st; FileTimeToSystemTime(&ft, &st);
    printf("%04u-%02u-%02u\n", st.wYear, st.wMonth, st.wDay);
}
```
