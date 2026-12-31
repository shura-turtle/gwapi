---
name: NtGetContextThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  GetThreadContext ရဲ့ NT version။ Thread ရဲ့ register တွေ (RIP, RSP စသဖြင့်) ဖတ်တယ်။
why_use: >-
  Debugger / injection (thread hijacking) မှာ သုံးတယ်။ ပုံမှန်ဆို GetThreadContext ပဲ။
related: [NtSetContextThread, NtSuspendThread]
pitfalls:
  - "Documented alternative: GetThreadContext။"
  - "Thread run နေတုန်း ဖတ်ရင် တန်ဖိုးတွေ မတည်ငြိမ်ဘူး — suspend အရင်လုပ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwGetContextThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, context, registers]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtGetContextThread(
  HANDLE   ThreadHandle,
  PCONTEXT Context
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် thread ရဲ့ handle — NtOpenThread / OpenThread ကရတာ — ပုံမှန် suspend လုပ်ထားရတယ် |
| Context | <span class="sal sal-inout">[in, out]</span> | PCONTEXT | ContextFlags သတ်မှတ်ပြီး ပေးရတယ်၊ register တွေ ဒီထဲ ပြန်ထည့်ပေးတယ် |

## Values

**[CONTEXT.ContextFlags (CONTEXT_*) Values →](/gwapi/api/ntgetcontextthread/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ handle။ ရတဲ့နေရာ: OpenThread။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |

## Malicious usage

**Attacker view** — GetThreadContext ရဲ့ NT-layer version — thread hijacking (T1055.003) အတွက် register ဖတ်တာကိုပဲ user-mode hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်တာ။ Debugger မဟုတ်တဲ့ process က တခြား thread ရဲ့ context ကို ဖတ်နေတာက သတိထားစရာပဲ။

**Defender view** — Kernel telemetry မှာ အတူတူ ပေါ်တုန်းပဲ — ETW Threat Intelligence နဲ့ Sysmon 10 ရဲ့ GrantedAccess မှာ THREAD_GET_CONTEXT ပါတာ။ နောက်မှာ NtSetContextThread နဲ့ resume လိုက်လာရင် hijacking chain ရှင်းသွားပြီ။

Defense — kernel-level telemetry (ETW-TI, Sysmon 10) ကို သုံးပြီး context access ကို API name မခွဲဘဲ စောင့်ကြည့်ပါ။
