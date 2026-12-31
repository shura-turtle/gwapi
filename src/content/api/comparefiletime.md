---
name: CompareFileTime
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  FILETIME နှစ်ခု ဘယ်ဟာ အရင်လဲ နှိုင်းပေးတာ။ ပထမဟာ စောရင် -1၊ တူရင် 0၊ နောက်ကျရင် 1။
why_use: >-
  ဖိုင်နှစ်ခု ဘယ်ဟာ အသစ်လဲ၊ cache သက်တမ်း ကုန်ပြီလား စစ်ဖို့။ 64-bit ကိန်းနှစ်ခု ကိုယ်တိုင် နှိုင်းလည်း ရပေမယ့် ဒါက ရှင်းတယ်။
related: [GetSystemTimeAsFileTime, FileTimeToSystemTime, GetFileInformationByHandle]
pitfalls:
  - "Return က -1/0/1 ပဲ၊ ကွာတဲ့ ပမာဏ မဟုတ်ဘူး။ ဘယ်လောက်ကွာလဲ သိချင်ရင် 64-bit ကိန်းပြောင်းပြီး နုတ်ရတယ်။"
  - "နှစ်ခုလုံး UTC FILETIME ဖြစ်မှ နှိုင်းလို့ မှန်မယ်။ Local ပြောင်းထားတာ ရောနှိုင်းရင် မှားမယ်။"
keywords: [compare, နှိုင်း, အသစ်, အဟောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
LONG CompareFileTime(
  const FILETIME *lpFileTime1,
  const FILETIME *lpFileTime2
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileTime1 | <span class="sal sal-in">[in]</span> | const FILETIME* | ပထမ အချိန် |
| lpFileTime2 | <span class="sal sal-in">[in]</span> | const FILETIME* | ဒုတိယ အချိန် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return တန်ဖိုး

| Value | Meaning |
|---|---|
| `-1` | ပထမဟာ စောတယ် (အဟောင်းပိုကျ) |
| `0` | အတူတူပဲ |
| `1` | ပထမဟာ နောက်ကျတယ် (အသစ်ပိုကျ) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| `LONG` | 32-bit လက္ခဏာပါ ကိန်း (-1, 0, 1 ပြန်ဖို့) |

## Return value

-1 / 0 / 1 ပြန်တယ်။ မကျဘူး (parameter မှန်ရင်)။

## Example

```c
FILETIME now; GetSystemTimeAsFileTime(&now);
/* fileTime က ဖိုင်က ရထားတာ */
int c = CompareFileTime(&fileTime, &now);
if (c < 0) printf("file is older than now\n");
```
