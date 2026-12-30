---
name: SuspendThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခုကို ခဏရပ်ထားတာ။ Thread က ဘယ်နေရာရောက်နေနေ
  ချက်ချင်း ရပ်သွားတယ်။ ResumeThread ခေါ်မှ ဆက် run တယ်။
why_use: >-
  Debugger တွေ thread ကို ရပ်ပြီး register/context ကြည့်ဖို့၊
  process hollowing လို technique တွေမှာ CREATE_SUSPENDED နဲ့ စပြီး ပြင်ဖို့ သုံးတယ်။
related: [ResumeThread, GetThreadContext, CreateProcessW, CreateRemoteThread]
pitfalls:
  - "Suspend count ရှိတယ် — နှစ်ခါ suspend လုပ်ရင် နှစ်ခါ resume လုပ်မှ ပြန် run တယ်။"
  - "Lock ကိုင်ထားတဲ့ thread ကို suspend လုပ်ရင် တခြား thread တွေ အဲဒီ lock ကို စောင့်ရင်း deadlock ဖြစ်နိုင်တယ်။ Synchronization အတွက် မသုံးနဲ့။"
keywords: [suspend, thread ရပ်, pause]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD SuspendThread(
  HANDLE hThread
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hThread | HANDLE | ရပ်မယ့် thread ရဲ့ လက်မှတ်နံပါတ် (handle)။ `THREAD_SUSPEND_RESUME` access လိုတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access နဲ့ return value

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_SUSPEND_RESUME` | `0x0002` | OpenThread မှာ တောင်းထားရမယ့် access |
| `Return = အရင် suspend count` | `0, 1, 2, ...` | မခေါ်ခင်က ရပ်ထားတဲ့ အကြိမ်ရေ။ 0 ဆိုရင် run နေခဲ့တယ် |
| `Return = -1` | `0xFFFFFFFF` | ကျတယ် — GetLastError() စစ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hThread`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: `THREAD_SUSPEND_RESUME` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အရင် suspend count ကို ပြန်တယ်။ ကျရင် `(DWORD)-1` + `GetLastError()`။

## Example

```c
SuspendThread(t);
/* ... context ကြည့် / ပြင် ... */
ResumeThread(t);
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Process hollowing (T1055.012) နဲ့ thread execution hijacking (T1055.003) ရဲ့ ပထမအဆင့် — target thread ကို ရပ်ထားမှ memory အစားထိုးတာ၊ context ပြောင်းတာတွေကို race မဖြစ်ဘဲ လုပ်နိုင်တယ်။ Early-bird APC injection မှာလည်း suspend ထားတဲ့ process အသစ်ကို သုံးတယ်။

သူ့တစ်လုံးတည်းက သံသယမဖြစ်ဘူး (debugger တွေလည်း သုံးတယ်) — ဒါပေမယ့် chain က မြင်သာတယ်: process အသစ် CREATE_SUSPENDED နဲ့ ပေါ် (Sysmon 1)၊ ပြီးရင် တခြား process က အဲဒါကို VM_WRITE access နဲ့ ဖွင့် (Sysmon 10)၊ နောက်ဆုံး resume လုပ်ပြီး image နဲ့ မကိုက်တဲ့ code run သွားတာ။

ကာကွယ်ရန် — suspended process ဖန်တီးပြီး cross-process write လိုက်လာတဲ့ chain ကို Sysmon 1+10 နဲ့ စောင့်ကြည့်ပါ။
