---
name: ResumeThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ရပ်ထားတဲ့ thread ကို ပြန် run ခိုင်းတာ။ SuspendThread ရဲ့ အတွဲ။
  CREATE_SUSPENDED နဲ့ စထားတဲ့ process/thread ကို စတင်ဖို့လည်း ဒါပဲသုံးတယ်။
why_use: >-
  Suspended အနေနဲ့ process စပြီး memory ပြင်၊ context ပြင်ပြီးမှ
  run ခိုင်းတဲ့ technique တွေမှာ အဓိက သုံးတယ်။
related: [SuspendThread, CreateProcessW, CreateThread, SetThreadContext]
pitfalls:
  - "Suspend count က 0 ရောက်မှ တကယ် run တယ်။ နှစ်ခါ suspend ထားရင် တစ်ခါ resume နဲ့ မရဘူး။"
keywords: [resume, thread ပြန် run, suspended]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD ResumeThread(
  HANDLE hThread
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | ပြန် run မယ့် thread ရဲ့ handle။ `THREAD_SUSPEND_RESUME` access လိုတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access နဲ့ return value

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_SUSPEND_RESUME` | `0x0002` | OpenThread မှာ တောင်းထားရမယ့် access |
| `Return = အရင် suspend count` | `0, 1, 2, ...` | မခေါ်ခင်က ရပ်ထားတဲ့ အကြိမ်ရေ။ 0 ဆိုရင် run နေခဲ့တယ် |
| `Return = -1` | `0xFFFFFFFF` | ကျတယ် — GetLastError() စစ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_SUSPEND_RESUME` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value

အရင် suspend count ကို ပြန်တယ်။ `1` ပြန်ရင် ဒီတစ်ခါနဲ့ တကယ် စပြီး run ပြီ။ ကျရင် `(DWORD)-1`။

## Example

```c
/* CREATE_SUSPENDED နဲ့ စထားတဲ့ child ကို စတင် */
ResumeThread(pi.hThread);
```

## Malicious usage

**Attacker view** — Hollowing / hijacking chain ရဲ့ နောက်ဆုံးအဆင့် — အစားထိုးထားတဲ့ code ဒါမှမဟုတ် ပြောင်းထားတဲ့ instruction pointer နဲ့ thread ကို ပြန် run စေတယ် (T1055.012 / T1055.003)။ Early-bird APC မှာလည်း resume လုပ်လိုက်မှ queued APC က စတယ်။

**Defender view** — Signal က resume မတိုင်ခင် ဖြစ်ခဲ့တာတွေမှာ ရှိတယ် — Sysmon 1 (suspended process creation)၊ Sysmon 10 (cross-process access/write)၊ ပြီးတော့ process ရဲ့ disk image နဲ့ memory ထဲက code မကိုက်တာ (hollowed process လက္ခဏာ)။ EDR တွေက image-vs-memory mismatch ကို စစ်နိုင်တယ်။

Defense — resume ပြီးမှ run တဲ့ code က disk image နဲ့ ကိုက်လား EDR နဲ့ စစ်ပြီး hollowed process detection ကို ဖွင့်ထားပါ။
