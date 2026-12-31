---
name: EnterCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Critical section သော့ကို ယူတာ။ တခြား thread က ကိုင်ထားရင်
  သူလွှတ်တဲ့ထိ ဒီနေရာမှာ ရပ်စောင့်နေမယ်။ ရပြီဆိုမှ နောက်စာကြောင်း ဆက်လုပ်တယ်။
why_use: >-
  Shared data ကို ကိုင်တွယ်မယ့် code အပိုင်း (critical section) မစခင်
  ခေါ်ရတယ်။ ဒါမှ thread တစ်ခုပဲ တစ်ချိန်တည်း အဲဒီ code ကို run မှာ။
related: [InitializeCriticalSection, LeaveCriticalSection, DeleteCriticalSection]
pitfalls:
  - "ပိုင်ရှင် thread ကိုယ်တိုင် ထပ် Enter လုပ်လို့ရတယ် (recursion) — ဒါပေမယ့် Enter လုပ်တဲ့ အကြိမ်အတိုင်း Leave ပြန်လုပ်မှ တကယ်လွတ်တယ်။"
  - "Leave မလုပ်ဘဲ return ထွက်သွားရင် ကျန်တဲ့ thread တွေ ထာဝရ စောင့်နေရမယ် (deadlock)။ Error လမ်းကြောင်းတွေမှာပါ Leave ပါအောင် သတိထား။"
  - "ကိုယ့် process ထဲက thread တွေအတွက်ပဲ။ Process အချင်းချင်း ကာကွယ်ချင်ရင် mutex သုံး။"
keywords: [critical section, enter, lock, thread, synchronization, recursion]
last_updated: "2026-12-30"
---

## Prototype

```c
void EnterCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | Initialize လုပ်ထားပြီးသား `CRITICAL_SECTION` ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCRITICAL_SECTION` | Critical section (thread တစ်ချိန်တည်း တစ်ခုပဲ ဝင်ခွင့်) struct ရဲ့ လိပ်စာ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။ သော့ရမှ ပြန်လာတယ် — တခြား thread ကိုင်ထားရင် အဲဒီ thread လွှတ်တဲ့ထိ စောင့်နေမယ်။ Timeout ပေးလို့ မရဘူး။ စောင့်မနေချင်ရင် `TryEnterCriticalSection` သုံးရတယ်။

## Example

```c
EnterCriticalSection(&cs);
counter++;              /* thread တစ်ခုပဲ တစ်ချိန်တည်း ဒီနေရာ ရောက်မယ် */
LeaveCriticalSection(&cs);
```
