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

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

စက် run နေတဲ့ အချိန်ကြာချိန်ကို တိုင်းတဲ့ API ကို sandbox စစ်ဆေးမှုမှာ သုံးတယ် — စက်က ဖွင့်ထားတာ မကြာသေးဘူးဆိုရင် analysis ပတ်ဝန်းကျင် ဖြစ်နိုင်တယ်လို့ ယူဆပြီး malware က မလုပ်ဘဲ နေတတ်တယ်၊ sleep လုပ်ပြီး တကယ်အချိန်ကုန်သလား ပြန်တိုင်းစစ်တာမျိုးလည်း ရှိတယ် (Time Based Evasion, T1497.003 / System Checks, T1497.001)။

ကာကွယ်သူကြည့်ရမှာ — uptime တိုင်းတာတွေ ဆက်တိုက်လုပ်ပြီး ရပ်သွားတဲ့ process ပုံစံ၊ EDR ရဲ့ anti-evasion telemetry ပါ။

ကာကွယ်ရန် — analysis စက်တွေကို ပုံမှန် user စက်လိုမျိုး uptime ကြာကြာ ထားပြီး အသုံးပြုနေတဲ့ လက္ခဏာတွေ ထည့်ထားပါ။
