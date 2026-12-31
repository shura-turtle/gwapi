---
name: DeleteCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Critical section ကို လုံးဝ မသုံးတော့ဘူးဆိုရင် ရှင်းပစ်တာ။
  Windows က နောက်ကွယ်မှာ ယူထားတဲ့ resource တွေကို ပြန်လွှတ်ပေးတယ်။
why_use: >-
  Object တစ်ခုနဲ့အတူ critical section ပါလာရင် object ဖျက်ချိန်မှာ
  ဒါပါ ခေါ်ရတယ်။ မခေါ်ရင် resource leak ဖြစ်နိုင်တယ်။
related: [InitializeCriticalSection, EnterCriticalSection, LeaveCriticalSection]
pitfalls:
  - "Thread တစ်ခုခုက ကိုင်ထားဆဲ (ဒါမှမဟုတ် စောင့်နေဆဲ) အချိန်မှာ delete လုပ်ရင် crash / undefined behavior ဖြစ်မယ်။ ဘယ်သူမှ မသုံးတော့မှ ဖျက်ရတယ်။"
  - "Delete ပြီးရင် အဲဒီ structure ကို ထပ် Enter လုပ်လို့ မရတော့ဘူး။ ပြန်သုံးချင်ရင် Initialize ပြန်လုပ်ရတယ်။"
keywords: [critical section, delete, cleanup, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void DeleteCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | ဖျက်မယ့် `CRITICAL_SECTION` ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCRITICAL_SECTION` | Critical section (thread တစ်ချိန်တည်း တစ်ခုပဲ ဝင်ခွင့်) struct ရဲ့ လိပ်စာ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။

## Example

```c
/* thread အားလုံး ရပ်ပြီးပြီ၊ ဘယ်သူမှ cs မသုံးတော့ဘူး */
DeleteCriticalSection(&cs);
```
