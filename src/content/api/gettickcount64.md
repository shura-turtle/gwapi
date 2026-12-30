---
name: GetTickCount64
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Windows စတက်ကတည်းက ကြာသွားတဲ့ အချိန်ကို millisecond နဲ့ ပြန်ပေးတာ။
  နာရီအချိန် (ဘယ်နှစ်၊ ဘယ်နှရက်) မဟုတ်ဘူး၊ ကြာချိန်တိုင်းဖို့ သက်သက်။
why_use: >-
  Code တစ်ခု ဘယ်လောက်ကြာလဲ တိုင်းဖို့၊ timeout စစ်ဖို့ သုံးတယ်။
  System နာရီကို user က ပြောင်းလိုက်ရင်တောင် ဒီတန်ဖိုးက နောက်ပြန်မသွားဘူး။
related: [QueryPerformanceCounter, Sleep]
pitfalls:
  - "အဟောင်း GetTickCount က DWORD မို့ 49.7 ရက်ကြာရင် 0 ကို ပြန်ပတ်တယ် (overflow)။ 64 ဆိုတဲ့ ဒီဟာက အဲဒီ ပြဿနာ မရှိဘူး။"
  - "တိကျမှုက ~10–16 ms လောက်ပဲ ရှိတယ်။ Millisecond အတိအကျ တိုင်းချင်ရင် QueryPerformanceCounter သုံး။"
keywords: [tick count, uptime, ကြာချိန်, millisecond]
last_updated: "2026-12-30"
---

## Prototype

```c
ULONGLONG GetTickCount64(void);
```

## Parameter များ

Parameter မရှိဘူး။



## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |

## Return value

Windows စတက်ကတည်းက ကြာချိန်ကို millisecond နဲ့ ပြန်တယ်။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
ULONGLONG start = GetTickCount64();
/* ... တိုင်းချင်တဲ့ code ... */
ULONGLONG elapsed = GetTickCount64() - start;
printf("took %llu ms\n", elapsed);
```
