---
name: CRITICAL_SECTION
header: winnt.h (Windows.h) — RTL_CRITICAL_SECTION, typedef in winbase.h
summary: >-
  Process ထဲ thread တွေ အချင်းချင်း lock လုပ်တဲ့ struct — mutex ထက် ပေါ့တယ်။
related: [InitializeCriticalSection, EnterCriticalSection, LeaveCriticalSection, DeleteCriticalSection]
last_updated: "2026-12-31"
---

InitializeCriticalSection နဲ့ စပြီး EnterCriticalSection/LeaveCriticalSection နဲ့ သုံးတယ်။ Kernel object မဟုတ်လို့ process ကျော်ပြီး သုံးလို့ မရဘူး။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _RTL_CRITICAL_SECTION {
  PRTL_CRITICAL_SECTION_DEBUG DebugInfo;
  LONG   LockCount;
  LONG   RecursionCount;
  HANDLE OwningThread;   // thread ID of owner
  HANDLE LockSemaphore;
  ULONG_PTR SpinCount;
} RTL_CRITICAL_SECTION;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `LockCount` | LONG | -1 = လွတ်နေတယ်၊ 0+ = lock ရှိ/စောင့်နေသူရှိ |
| `RecursionCount` | LONG | ပိုင်ရှင် thread က ဘယ်နှစ်ခါ ထပ်ဝင်ထားလဲ |
| `OwningThread` | HANDLE | Lock ကိုင်ထားတဲ့ thread ရဲ့ ID |
| `SpinCount` | ULONG_PTR | Kernel ကို မဆင်းခင် spin လုပ်မယ့် အကြိမ် |

## Pitfalls (သတိထားစရာ)

- Field တွေကို တိုက်ရိုက် မပြင်ရဘူး — API တွေနဲ့ပဲ သုံးရမယ်။ Struct က opaque လို့ သဘောထား။
- တူညီ thread က ထပ်ဝင်လို့ရတယ် (recursive) — SRWLock က မရဘူး။
- DeleteCriticalSection မလုပ်ခင် ဘယ်သူမှ မသုံးနေတာ သေချာရမယ်။
