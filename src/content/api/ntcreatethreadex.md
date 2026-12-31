---
name: NtCreateThreadEx
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: Vista+
summary: >-
  CreateRemoteThread အောက်က NT function။ ကိုယ့် process ထဲမှာရော တခြား process ထဲမှာပါ thread ဆောက်နိုင်တယ်။
why_use: >-
  Injection research မှာ CreateRemoteThread ထက် flag/attribute ပိုထိန်းနိုင်လို့ သုံးကြတယ်။ ပုံမှန်ဆို CreateThread / CreateRemoteThread ပဲ။
related: [NtResumeThread, NtQueueApcThread]
pitfalls:
  - "Documented alternative: CreateRemoteThread။"
  - "Vista မတိုင်ခင် NtCreateThread (ပိုရှုပ်တယ်) ပဲ ရှိခဲ့တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateThreadEx ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, create thread, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateThreadEx(
  PHANDLE            ThreadHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  HANDLE             ProcessHandle,
  PVOID              StartRoutine,
  PVOID              Argument,
  ULONG              CreateFlags,
  SIZE_T             ZeroBits,
  SIZE_T             StackSize,
  SIZE_T             MaximumStackSize,
  PPS_ATTRIBUTE_LIST AttributeList
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ရလာမယ့် thread ရဲ့ handle (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | THREAD_ALL_ACCESS စသဖြင့် |
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Thread ဆောက်မယ့် process |
| StartRoutine | <span class="sal sal-in">[in]</span> | PVOID | Thread စမယ့် address — target process ထဲက ဖြစ်ရတယ် |
| Argument | <span class="sal sal-in">[in]</span> | PVOID | Start routine ကို ပေးမယ့် argument |
| CreateFlags | <span class="sal sal-in">[in]</span> | ULONG | 0 = ချက်ချင်း run, THREAD_CREATE_FLAGS_CREATE_SUSPENDED (0x1) = ရပ်ထား |
| StackSize / MaximumStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | 0 ဆိုရင် default |
| AttributeList | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PPS_ATTRIBUTE_LIST | ပုံမှန် NULL |

## Values

**[dwCreationFlags, CreateFlags Values →](/gwapi/api/ntcreatethreadex/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **`ProcessHandle`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |

## Malicious usage

**Attacker view** — CreateRemoteThread ရဲ့ NT-layer version ဖြစ်လို့ တိုက်ခိုက်သူတွေက user-mode hook တွေ ရှောင်ဖို့ (T1106 Native API) ဒီကောင်ကို တိုက်ရိုက် ခေါ်ကြတယ်။ လုပ်တာကတော့ အတူတူပဲ — တခြား process ထဲ thread အသစ်ဖွင့်ပြီး injected code run စေတာ (T1055.001)။

**Defender view** — API နာမည် ပြောင်းသွားပေမယ့် kernel အဆင့်မှာ အတူတူပဲမို့ Sysmon Event 8 (CreateRemoteThread) မှာ ပေါ်တုန်းပဲ၊ ETW Threat Intelligence ကလည်း မြင်တယ်။ ဒါကြောင့် ကာကွယ်သူတွေက Win32 API name ကိုပဲ မကြည့်ဘဲ kernel telemetry ကို ကြည့်ကြတယ်။

Defense — Sysmon 8 နဲ့ ETW Threat Intelligence လို kernel-level telemetry ကို အားကိုးပြီး user-mode hook တစ်ခုတည်းနဲ့ မဆုံးဖြတ်ပါနဲ့။
