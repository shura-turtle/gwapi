---
name: AcquireSRWLockExclusive
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  SRWLock ကို ရေးခွင့် (exclusive) အနေနဲ့ ယူတာ။ ကိုယ်ကိုင်ထားချိန်မှာ
  တခြား reader ရော writer ပါ ဘယ်သူမှ ဝင်လို့မရဘူး။ တစ်ယောက်ယောက်
  ကိုင်ထားရင် လွတ်တဲ့ထိ စောင့်နေမယ်။
why_use: >-
  Shared data ကို ပြင်မယ့် (ရေးမယ့်) အချိန်မှာ သုံးတယ်။ ဖတ်ရုံပဲဆိုရင်
  AcquireSRWLockShared သုံးရင် reader တွေ တစ်ပြိုင်တည်း ဝင်လို့ရတယ်။
related: [InitializeSRWLock, ReleaseSRWLockExclusive, EnterCriticalSection]
pitfalls:
  - "Critical section လို recursion မရဘူး — ကိုယ်ကိုင်ထားပြီးသား lock ကို ထပ် acquire လုပ်ရင် ကိုယ့်ဘာသာ deadlock ဖြစ်မယ်။"
  - "ပိုင်ရှင် thread ဆိုတာ မှတ်မထားဘူး။ ဒါကြောင့် ယူတဲ့ thread နဲ့ လွှတ်တဲ့ thread မတူရင် အခြေအနေ ပျက်နိုင်တယ် — ယူတဲ့သူကပဲ လွှတ်ရတယ်။"
  - "Timeout ပေးလို့ မရဘူး။ စောင့်မနေချင်ရင် TryAcquireSRWLockExclusive သုံး။"
keywords: [srwlock, exclusive, writer, lock, synchronization, acquire]
last_updated: "2026-12-30"
---

## Prototype

```c
void AcquireSRWLockExclusive(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-inout">[in, out]</span> | PSRWLOCK | Initialize လုပ်ထားပြီးသား `SRWLOCK` ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PSRWLOCK` | SRW lock struct ရဲ့ လိပ်စာ — ဖတ်တာ အများကြီး တပြိုင်တည်း၊ ရေးတာ တစ်ခုပဲ ဆိုတဲ့ lock |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။ Lock ရမှ ပြန်လာတယ်။

## Example

```c
AcquireSRWLockExclusive(&lock);
shared_value = 42;              /* ရေးနေချိန် ဘယ်သူမှ မဝင်ရ */
ReleaseSRWLockExclusive(&lock);
```
