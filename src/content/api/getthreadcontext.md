---
name: GetThreadContext
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread ရဲ့ CPU register တွေ (RIP, RSP, RAX စသဖြင့်) ကို ဖတ်တာ။
  Thread က ဘယ် instruction မှာ ရောက်နေလဲ သိရတယ်။
why_use: >-
  Debugger, crash handler, process hollowing မှာ entry point ပြင်ဖို့ သုံးတယ်။
  ပုံမှန် thread ကို အရင် suspend လုပ်ပြီးမှ ဖတ်ရတယ်။
related: [SetThreadContext, SuspendThread, ResumeThread]
pitfalls:
  - "CONTEXT structure ရဲ့ ContextFlags field ကို အရင် သတ်မှတ်ရတယ် — ဘာဖတ်ချင်လဲ ပြောတာ။ CONTEXT_FULL / CONTEXT_CONTROL စသဖြင့်။"
  - "Run နေတဲ့ thread ရဲ့ context ဖတ်ရင် တန်ဖိုးတွေ ပြောင်းနေလို့ အဓိပ္ပာယ်မရှိဘူး။ Suspend အရင်လုပ်။"
  - "32-bit process ကို 64-bit ကနေ ဖတ်ရင် Wow64GetThreadContext သုံးရတယ်။"
keywords: [context, register, rip, debugger]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetThreadContext(
  HANDLE    hThread,
  LPCONTEXT lpContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | thread ရဲ့ handle။ `THREAD_GET_CONTEXT` access လိုတယ် |
| lpContext | <span class="sal sal-inout">[in, out]</span> | LPCONTEXT | Register တွေ ထည့်ပေးမယ့် CONTEXT structure။ `ContextFlags` အရင် ဖြည့်ရမယ် |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/api/getthreadcontext/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_GET_CONTEXT` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ register တန်ဖိုးတွေ structure ထဲမှာ ရှိတယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
SuspendThread(t);
if (GetThreadContext(t, &ctx))
    printf("RIP = %p\n", (void*)ctx.Rip);
ResumeThread(t);
```

## Malicious usage

**Attacker view** — Thread execution hijacking (T1055.003) မှာ target thread ရဲ့ register တွေ (အထူးသဖြင့် instruction pointer) ကို အရင် ဖတ်ဖို့ သုံးတယ် — ဘယ်နေရာမှာ ရပ်နေလဲ သိမှ SetThreadContext နဲ့ injected code ဆီ လွှဲလို့ရတယ်။ Debugger တွေလည်း ပုံမှန်သုံးတဲ့ API ပဲ။

**Defender view** — သံသယက context ဖတ်တာကိုယ်တိုင်မှာ မဟုတ်ဘဲ တွဲဖက်အဆင့်တွေမှာ ရှိတယ် — Sysmon 10 မှာ THREAD_GET_CONTEXT + THREAD_SET_CONTEXT + VM_WRITE တွဲတောင်းတဲ့ access၊ suspend→context change→resume chain။ ETW Threat Intelligence က thread context access ကို မြင်နိုင်တယ်။

Defense — THREAD_SET_CONTEXT ပါတဲ့ cross-process access (Sysmon 10) ကို alert ထားပြီး suspend/context/resume chain ကို တွဲကြည့်ပါ။
