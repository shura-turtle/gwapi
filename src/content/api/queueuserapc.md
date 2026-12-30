---
name: QueueUserAPC
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခုရဲ့ APC queue ထဲကို function တစ်ခု ထည့်ပေးတာ။
  Thread က alertable wait ဝင်တဲ့အခါ အဲဒီ function ကို run ပေးတယ်။
why_use: >-
  APC injection technique ရဲ့ အဓိက API။ Thread အသစ်မဖွင့်ဘဲ
  ရှိပြီးသား thread ထဲမှာ ကိုယ့် code run ခိုင်းလို့ရတယ်။
related: [CreateRemoteThread, OpenThread, SuspendThread]
pitfalls:
  - "Thread က alertable state (SleepEx, WaitForSingleObjectEx TRUE နဲ့) ဝင်မှ APC run တယ်။ မဝင်ရင် queue ထဲမှာ ထိုင်စောင့်နေမယ် — ဘယ်တော့မှ မ run တာလည်း ဖြစ်နိုင်တယ်။"
  - "Handle မှာ THREAD_SET_CONTEXT access လိုတယ်။"
  - "Early-bird APC ဆိုတာ suspended process ရဲ့ main thread မှာ queue ထည့်ပြီး resume လုပ်တဲ့ ပုံစံ — စစချင်း run တယ်။"
keywords: [apc, injection, queue, alertable]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD QueueUserAPC(
  PAPCFUNC  pfnAPC,
  HANDLE    hThread,
  ULONG_PTR dwData
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| pfnAPC | PAPCFUNC | Run စေချင်တဲ့ function — `VOID CALLBACK Func(ULONG_PTR)` ပုံစံ။ ပစ်မှတ် process ရဲ့ လက်မှတ်နံပါတ် (handle) — NtOpenProcess / OpenProcess ကရတာ ထဲက address ဖြစ်ရတယ် |
| hThread | HANDLE | ပစ်မှတ် thread ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenThread / CreateThread ကရတာ |
| dwData | ULONG_PTR | Function ကို ပေးမယ့် argument တစ်ခု |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_SET_CONTEXT` | `0x0010` | OpenThread မှာ ဒီ access လိုတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`pfnAPC`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`hThread`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateThread။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `ULONG_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း (64-bit Windows မှာ 64-bit) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **APC** | Asynchronous Procedure Call၊ thread ရဲ့ အလုပ်တန်းစီထဲ function တစ်ခု ထည့်ပေးတာ။ Thread က alertable wait ရောက်မှ run တယ် |

## Return value

အောင်မြင်ရင် 0 မဟုတ်တဲ့ တန်ဖိုး၊ ကျရင် `0` + `GetLastError()`။

## Example

```c
/* suspended child ရဲ့ main thread မှာ APC ထည့် (early-bird) */
QueueUserAPC((PAPCFUNC)loadLibraryAddr, pi.hThread,
             (ULONG_PTR)remoteDllPath);
ResumeThread(pi.hThread);
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

APC injection (T1055.004) ရဲ့ အဓိက API — target thread ရဲ့ APC queue ထဲကို function တစ်ခု တန်းစီထည့်ထားပြီး thread က alertable wait ဝင်တဲ့အခါ အဲဒီ function ကို run စေတယ်။ CreateRemoteThread လို thread အသစ် မဖွင့်လို့ Sysmon 8 မှာ မပေါ်ဘဲ ရှောင်နိုင်တဲ့ နည်းလမ်းအဖြစ် သုံးကြတယ်။ Early-bird APC ဆိုရင် suspend ထားတဲ့ process ရဲ့ main thread မှာ queue လုပ်ပြီး resume လုပ်လိုက်တာမျိုး။

ကာကွယ်သူတွေ ကြည့်တာ — Sysmon 10 မှာ THREAD_SET_CONTEXT / VM_WRITE ပါတဲ့ access၊ EDR ရဲ့ APC queue telemetry၊ ETW Threat Intelligence ရဲ့ queue-APC event တွေ။ Thread အသစ်မပေါ်ဘဲ target ထဲမှာ private memory က code run သွားတာကလည်း signal ပဲ။

ကာကွယ်ရန် — ETW Threat Intelligence / EDR APC telemetry ကို ဖွင့်ပြီး cross-process APC queue လုပ်တာကို alert ထားပါ။
