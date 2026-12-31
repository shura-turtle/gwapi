---
name: NtQueueApcThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  QueueUserAPC ရဲ့ NT version။ Thread ရဲ့ APC queue ထဲ function တစ်ခု ထည့်ထားတယ် — thread က alertable wait ဝင်မှ run တယ်။
why_use: >-
  APC injection research မှာ သုံးတယ်။ ပုံမှန်ဆို QueueUserAPC ပဲ။
related: [NtCreateThreadEx]
pitfalls:
  - "Documented alternative: QueueUserAPC။"
  - "Thread က alertable state မဝင်ရင် APC run မှာ မဟုတ်ဘူး — ဒါက အဓိက ကန့်သတ်ချက်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueueApcThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, apc, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueueApcThread(
  HANDLE          ThreadHandle,
  PPS_APC_ROUTINE ApcRoutine,
  PVOID           ApcArgument1,
  PVOID           ApcArgument2,
  PVOID           ApcArgument3
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် thread ရဲ့ handle — NtOpenThread / OpenThread ကရတာ |
| ApcRoutine | <span class="sal sal-in">[in]</span> | PPS_APC_ROUTINE | Run မယ့် function address — target process ထဲက ဖြစ်ရတယ် |
| ApcArgument1-3 | <span class="sal sal-in">[in]</span> | PVOID | Argument သုံးခု |

## Values

**[Return value Values →](/gwapi/api/ntqueueapcthread/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ handle။ ရတဲ့နေရာ: OpenThread။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |

## Malicious usage

**Attacker view** — QueueUserAPC ရဲ့ NT-layer version — APC injection (T1055.004) ကိုပဲ user-mode hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်တာ။ Special user APC ဆိုတဲ့ variant က alertable wait မလိုဘဲ thread ကို အတင်း run စေနိုင်လို့ ပိုပြီး အသုံးများလာတယ်။

**Defender view** — Kernel အဆင့်မှာ APC queue လုပ်တာက မြင်သာတုန်းပဲ — ETW Threat Intelligence နဲ့ EDR kernel callback တွေက မှတ်နိုင်တယ်။ Sysmon မှာ တိုက်ရိုက် APC event မရှိလို့ Sysmon 10 (ProcessAccess) နဲ့ target ထဲက private executable memory ကို တွဲကြည့်ရတယ်။

Defense — ETW-TI APC event တွေကို collect လုပ်ပြီး Sysmon 10 access pattern နဲ့ တွဲ alert လုပ်ပါ။
