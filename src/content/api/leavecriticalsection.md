---
name: LeaveCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Critical section သော့ကို ပြန်လွှတ်တာ။ စောင့်နေတဲ့ နောက် thread
  တစ်ခု ဝင်ခွင့်ရသွားမယ်။
why_use: >-
  Shared data ကိုင်တွယ်ပြီးတိုင်း ခေါ်ရတယ်။ Enter နဲ့ အမြဲ အတွဲလိုက်
  ရှိရမယ် — တစ်ခု ကျန်ခဲ့ရင် deadlock ဖြစ်မယ်။
related: [EnterCriticalSection, InitializeCriticalSection, DeleteCriticalSection]
pitfalls:
  - "Enter လုပ်တဲ့ အကြိမ်အတိုင်း Leave လုပ်ရတယ်။ Recursion နဲ့ နှစ်ခါ ဝင်ထားရင် တစ်ခါ Leave လုပ်ရုံနဲ့ မလွတ်သေးဘူး။"
  - "ကိုယ်မပိုင်တဲ့ critical section ကို Leave လုပ်ရင် အခြေအနေ ပျက်ပြီး ရှာရခက်တဲ့ bug တွေ ဖြစ်မယ်။"
keywords: [critical section, leave, unlock, thread, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void LeaveCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | ကိုယ်ပိုင်ထားတဲ့ `CRITICAL_SECTION` ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCRITICAL_SECTION` | Critical section (thread တစ်ချိန်တည်း တစ်ခုပဲ ဝင်ခွင့်) struct ရဲ့ လိပ်စာ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။

## Example

```c
EnterCriticalSection(&cs);
list_add(item);
LeaveCriticalSection(&cs);   /* မမေ့နဲ့ */
```
