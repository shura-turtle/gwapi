---
name: GetCurrentProcessId
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ရဲ့ PID နံပါတ် ပြန်ပေးတာ။ PID ဆိုတာ run နေတဲ့
  process တစ်ခုချင်းစီကို Windows က ပေးထားတဲ့ နံပါတ်။
why_use: >-
  Log ရေးတဲ့အခါ၊ ကိုယ့် PID ကို တခြား program ကို ပြောပြဖို့၊
  debug လုပ်တဲ့အခါ သုံးတယ်။
related: [GetCurrentProcess, GetCurrentThreadId, OpenProcess]
pitfalls:
  - "PID က process သေပြီးရင် ပြန်သုံးခံရနိုင်တယ်။ PID တစ်ခုတည်းနဲ့ process ကို အမြဲမှတ်ထားလို့ မရဘူး။"
keywords: [pid, process id, ကိုယ့် pid]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentProcessId(void);
```

## Parameter များ

Parameter မရှိဘူး။






## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

ကိုယ့် PID ကို DWORD အနေနဲ့ ပြန်တယ်။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
printf("my pid = %lu\n", GetCurrentProcessId());
```
