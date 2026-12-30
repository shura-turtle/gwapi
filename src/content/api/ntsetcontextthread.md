---
name: NtSetContextThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  SetThreadContext ရဲ့ NT version။ Thread register တွေ ပြင်ရေးတယ် — RIP ပြောင်းပြီး code လမ်းကြောင်း လွှဲလို့ရတယ်။
why_use: >-
  Thread hijacking research မှာ သုံးတယ်။ ပုံမှန်ဆို SetThreadContext ပဲ။
related: [NtGetContextThread, NtResumeThread]
pitfalls:
  - "Documented alternative: SetThreadContext။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetContextThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, context, hijack]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetContextThread(
  HANDLE   ThreadHandle,
  PCONTEXT Context
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ThreadHandle | HANDLE | ပစ်မှတ် thread ရဲ့ လက်မှတ်နံပါတ် (handle) — NtOpenThread / OpenThread ကရတာ — suspend လုပ်ထားရမယ် |
| Context | PCONTEXT | သတ်မှတ်မယ့် register တန်ဖိုးတွေ |

## တန်ဖိုးများ

**[CONTEXT.ContextFlags (CONTEXT_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntsetcontextthread/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenThread။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | လက်မှတ်နံပါတ် (handle) မှားတယ် / ပိတ်ပြီးသား |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

SetThreadContext ရဲ့ NT version — thread execution hijacking (T1055.003) ကို hook ရှောင်ပြီး (T1106) လုပ်တဲ့ လမ်းကြောင်း။ Instruction pointer ကို injected code ဆီ လွှဲတာက အဓိက အဆင့်ပဲ။

ETW Threat Intelligence က set-context ကို kernel ကနေ မှတ်နိုင်ပြီး Sysmon 10 မှာ THREAD_SET_CONTEXT access ပေါ်တယ်။ Thread က private memory ကနေ run နေတာနဲ့ တွဲမြင်ရင် အတည်ပြုနိုင်တယ်။

ကာကွယ်ရန် — ETW-TI set-context event တွေကို collect လုပ်ပြီး cross-process context change ကို alert ထားပါ။
