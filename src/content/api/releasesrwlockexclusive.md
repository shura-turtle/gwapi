---
name: ReleaseSRWLockExclusive
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  Exclusive အနေနဲ့ ယူထားတဲ့ SRWLock ကို ပြန်လွှတ်တာ။
  စောင့်နေတဲ့ reader တွေ (ဒါမှမဟုတ် နောက် writer တစ်ယောက်)
  ဝင်ခွင့် ရသွားမယ်။
why_use: >-
  Data ရေးပြီးတိုင်း ခေါ်ရတယ်။ AcquireSRWLockExclusive နဲ့
  အမြဲ အတွဲလိုက် ရှိရမယ်။
related: [AcquireSRWLockExclusive, InitializeSRWLock, LeaveCriticalSection]
pitfalls:
  - "Shared (reader) အနေနဲ့ ယူထားရင် ReleaseSRWLockShared နဲ့ လွှတ်ရတယ်။ Exclusive release နဲ့ မှားလွှတ်ရင် အခြေအနေ ပျက်မယ်။"
  - "ကိုယ်မယူထားတဲ့ lock ကို လွှတ်ရင် undefined behavior — crash ဖြစ်နိုင်တယ်။"
keywords: [srwlock, exclusive, release, unlock, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void ReleaseSRWLockExclusive(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-inout">[in, out]</span> | PSRWLOCK | Exclusive ယူထားတဲ့ `SRWLOCK` ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PSRWLOCK` | SRW lock struct ရဲ့ လိပ်စာ — ဖတ်တာ အများကြီး တပြိုင်တည်း၊ ရေးတာ တစ်ခုပဲ ဆိုတဲ့ lock |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။

## Example

```c
AcquireSRWLockExclusive(&lock);
cache_clear();
ReleaseSRWLockExclusive(&lock);   /* မမေ့နဲ့ */
```
