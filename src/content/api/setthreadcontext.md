---
name: SetThreadContext
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread ရဲ့ CPU register တွေကို ပြင်ရေးတာ။ RIP ကို ပြောင်းလိုက်ရင်
  thread က resume လုပ်တဲ့အခါ ကိုယ်ညွှန်တဲ့ နေရာကနေ စပြီး run တယ်။
why_use: >-
  Process hollowing မှာ suspended process ရဲ့ entry point ကို
  ကိုယ့် code ဆီ လွှဲဖို့၊ debugger မှာ register ပြင်ဖို့ သုံးတယ်။
related: [GetThreadContext, SuspendThread, ResumeThread, CreateProcessW]
pitfalls:
  - "Thread က suspended ဖြစ်နေမှ ပြင်ရတယ်။ Run နေတုန်း ပြင်ရင် crash ဖို့ များတယ်။"
  - "ContextFlags မှာ ပြင်ချင်တဲ့ အပိုင်းတွေ ပါအောင် သတ်မှတ်ရတယ်။ မပါရင် အဲဒီ register တွေ မပြောင်းဘူး။"
keywords: [set context, register ပြင်, rip, hollowing]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadContext(
  HANDLE          hThread,
  const CONTEXT   *lpContext
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hThread | HANDLE | thread ရဲ့ လက်မှတ်နံပါတ် (handle)။ `THREAD_SET_CONTEXT` access လိုတယ် |
| lpContext | const CONTEXT* | ပြင်မယ့် register တန်ဖိုးတွေ။ GetThreadContext နဲ့ အရင်ဖတ်၊ ပြင်ချင်တာပြင်၊ ပြန်ရေး ပုံစံသုံးကြ |

## တန်ဖိုးများ

**[CONTEXT.ContextFlags (CONTEXT_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/setthreadcontext/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_SET_CONTEXT` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
CONTEXT ctx = {0};
ctx.ContextFlags = CONTEXT_FULL;
GetThreadContext(pi.hThread, &ctx);
ctx.Rip = (DWORD64)newEntry;   /* entry point လွှဲ */
SetThreadContext(pi.hThread, &ctx);
ResumeThread(pi.hThread);
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Thread execution hijacking (T1055.003) ရဲ့ အဓိက အဆင့် — suspend ထားတဲ့ target thread ရဲ့ instruction pointer ကို injected code ဆီ လွှဲလိုက်ပြီး resume လုပ်ရင် thread အသစ်မဖွင့်ဘဲ code run သွားတယ်။ Sysmon 8 (CreateRemoteThread) ကို ရှောင်တဲ့ နည်းလမ်းပဲ။

ကာကွယ်သူတွေ ကြည့်တာ — Sysmon 10 မှာ THREAD_SET_CONTEXT access၊ ETW Threat Intelligence ရဲ့ set-context event၊ thread ရဲ့ start / current address က private executable memory ထဲ ရောက်သွားတာ။ Legit software က တခြား process ရဲ့ thread context ကို ပြောင်းတာ ရှားတယ်။

ကာကွယ်ရန် — cross-process SetThreadContext ကို ETW-TI / EDR နဲ့ monitor လုပ်ပြီး Sysmon 10 မှာ THREAD_SET_CONTEXT ကို alert ထားပါ။
