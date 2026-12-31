---
name: InitializeSRWLock
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  SRWLock (Slim Reader/Writer Lock) ဆိုတာ critical section ထက်
  ပိုပေါ့ပါးတဲ့ သော့မျိုး။ ဖတ်တဲ့သူတွေ အများကြီး တစ်ပြိုင်တည်း
  ဝင်လို့ရပြီး ရေးတဲ့သူကတော့ တစ်ယောက်တည်း သီးသန့် ဝင်ရတယ်။
  ဒီ API က အဲဒီ SRWLOCK ကို စသုံးဖို့ ပြင်ဆင်တာ။
why_use: >-
  Data ကို ဖတ်တာများပြီး ရေးတာ နည်းတဲ့အခါ အကောင်းဆုံးပဲ —
  reader တွေ အချင်းချင်း မစောင့်ရဘူး။ Size ကလည်း pointer တစ်ခုစာပဲ
  ရှိလို့ structure ထဲ ထည့်ထားရတာ ပေါ့ပါးတယ်။ ကိုယ့် process ထဲက
  thread တွေအတွက်ပဲ သုံးလို့ရတယ်။
related: [AcquireSRWLockExclusive, ReleaseSRWLockExclusive, InitializeCriticalSection]
pitfalls:
  - "Static အနေနဲ့ ကြေညာထားရင် SRWLOCK_INIT နဲ့ တန်းသတ်မှတ်လို့ရတယ်၊ Initialize ခေါ်စရာ မလိုဘူး။"
  - "SRWLock အတွက် delete / cleanup API မရှိဘူး — မသုံးတော့ရင် ဒီအတိုင်း ထားလိုက်ရုံပဲ။"
  - "Windows Vista မတိုင်ခင် မရှိဘူး။ XP ပါ support လုပ်ရရင် critical section သုံး။"
keywords: [srwlock, slim reader writer, lock, synchronization, initialize]
last_updated: "2026-12-30"
---

## Prototype

```c
void InitializeSRWLock(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-out">[out]</span> | PSRWLOCK | ပြင်ဆင်မယ့် `SRWLOCK` structure ရဲ့ pointer |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PSRWLOCK` | SRW lock struct ရဲ့ လိပ်စာ — ဖတ်တာ အများကြီး တပြိုင်တည်း၊ ရေးတာ တစ်ခုပဲ ဆိုတဲ့ lock |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |

## Return value

Return value မရှိဘူး (`void`)။ မကျဘူး။

## Example

```c
SRWLOCK lock;
InitializeSRWLock(&lock);
/* ဒါမှမဟုတ် static ဆိုရင်: SRWLOCK lock = SRWLOCK_INIT; */
```
