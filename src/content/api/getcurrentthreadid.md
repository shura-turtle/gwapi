---
name: GetCurrentThreadId
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် thread ရဲ့ TID နံပါတ် ပြန်ပေးတာ။ Thread တစ်ခုချင်းစီမှာ
  system တစ်ခုလုံးအတွက် ထူးခြားတဲ့ နံပါတ်ရှိတယ်။
why_use: >-
  Log မှာ ဘယ် thread က ရေးတာလဲ ခွဲဖို့၊ debug လုပ်တဲ့အခါ သုံးတယ်။
related: [GetCurrentThread, GetCurrentProcessId, OpenThread]
pitfalls:
  - "TID က thread သေပြီးရင် ပြန်သုံးခံရနိုင်တယ်။ ကြာကြာ မှတ်ထားလို့ မရဘူး။"
keywords: [tid, thread id]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentThreadId(void);
```

## Parameter များ

Parameter မရှိဘူး။






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **TID** | Thread ID၊ thread တစ်ခုချင်းစီရဲ့ နံပါတ် |

## Return value

ကိုယ့် TID ကို DWORD အနေနဲ့ ပြန်တယ်။

## Example

```c
printf("tid = %lu\n", GetCurrentThreadId());
```
