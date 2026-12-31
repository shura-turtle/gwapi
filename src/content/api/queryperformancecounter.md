---
name: QueryPerformanceCounter
dll: kernel32.dll
header: profileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  အတိကျဆုံး အချိန်တိုင်းကိရိယာ။ Counter တန်ဖိုးက အချိန်နဲ့အမျှ
  တက်နေတဲ့ နံပါတ်တစ်ခု၊ အဲဒီနံပါတ်ကို နှစ်ခါဖတ်ပြီး ကွာခြားချက်ယူရင်
  ကြာချိန်ကို microsecond အဆင့်ထိ တိုင်းလို့ရတယ်။
why_use: >-
  Performance တိုင်းဖို့ (benchmark), game မှာ frame ကြာချိန် တိုင်းဖို့
  သုံးတယ်။ GetTickCount64 ထက် အများကြီး ပိုတိကျတယ်။
related: [QueryPerformanceFrequency, GetTickCount64]
pitfalls:
  - "Counter တန်ဖိုးချည်းပဲက အဓိပ္ပာယ် မရှိဘူး။ QueryPerformanceFrequency နဲ့ စားမှ စက္ကန့် ဖြစ်တယ်။"
  - "နာရီအချိန် မဟုတ်ဘူး။ နေ့စွဲ/အချိန် သိချင်ရင် ဒါ မသုံးနဲ့၊ ကြာချိန်တိုင်းဖို့ပဲ။"
keywords: [performance counter, qpc, အချိန်တိုင်း, benchmark]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL QueryPerformanceCounter(
  LARGE_INTEGER *lpPerformanceCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPerformanceCount | <span class="sal sal-out">[out]</span> | LARGE_INTEGER* | Counter တန်ဖိုး လက်ခံမယ့် variable ရဲ့ လိပ်စာ။ တန်ဖိုးအစစ်က `.QuadPart` ထဲမှာ |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LARGE_INTEGER` | 64-bit ကိန်း။ ဖိုင်အရွယ်၊ အချိန် စတဲ့ ကြီးတဲ့ကိန်းတွေအတွက် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ လက်တွေ့ Windows မှာ ကျတယ်ဆိုတာ မရှိသလောက်ပဲ၊ ဒါပေမဲ့ return ကို စစ်တာ ကောင်းတယ်။

## Example

```c
LARGE_INTEGER start, end, freq;
QueryPerformanceFrequency(&freq);
QueryPerformanceCounter(&start);
/* ... တိုင်းချင်တဲ့ code ... */
QueryPerformanceCounter(&end);
double sec = (double)(end.QuadPart - start.QuadPart) / freq.QuadPart;
printf("took %.6f sec\n", sec);
```
