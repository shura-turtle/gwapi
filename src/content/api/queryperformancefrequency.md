---
name: QueryPerformanceFrequency
dll: kernel32.dll
header: profileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Performance counter က တစ်စက္ကန့်မှာ ဘယ်လောက် တက်လဲ (ticks per second)
  ပြောပြတာ။ QueryPerformanceCounter ရဲ့ နံပါတ်ကို ဒါနဲ့ စားမှ
  စက္ကန့် ဖြစ်တယ်။
why_use: >-
  Counter ကွာခြားချက်ကို အချိန်အစစ် ပြောင်းဖို့ လိုလို့ သုံးတယ်။
  တန်ဖိုးက boot တစ်ခုလုံး မပြောင်းဘူးမို့ program စစချင်း တစ်ခါပဲ ခေါ်ရင် ရတယ်။
related: [QueryPerformanceCounter, GetTickCount64]
pitfalls:
  - "Frequency က စက်တစ်လုံးနဲ့ တစ်လုံး မတူဘူး။ ကိန်းသေ မှတ်မထားနဲ့၊ API ခေါ်ပြီး ယူ။"
keywords: [performance frequency, qpf, ticks per second, အချိန်တိုင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryPerformanceFrequency(
  LARGE_INTEGER *lpFrequency
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFrequency | <span class="sal sal-out">[out]</span> | LARGE_INTEGER* | တစ်စက္ကန့်စာ tick အရေအတွက် လက်ခံမယ့် variable ရဲ့ လိပ်စာ။ တန်ဖိုးအစစ်က `.QuadPart` ထဲမှာ |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LARGE_INTEGER` | 64-bit ကိန်း။ ဖိုင်အရွယ်၊ အချိန် စတဲ့ ကြီးတဲ့ကိန်းတွေအတွက် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ လက်တွေ့ Windows မှာ ကျတယ်ဆိုတာ မရှိသလောက်ပဲ။

## Example

```c
LARGE_INTEGER freq;
QueryPerformanceFrequency(&freq);
printf("counter ticks per second: %lld\n", freq.QuadPart);
```
