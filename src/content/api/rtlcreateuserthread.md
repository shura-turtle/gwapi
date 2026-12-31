---
name: RtlCreateUserThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Thread အသစ် ဆောက်တယ် — ကိုယ့် process ထဲမှာရော တခြား process ထဲမှာပါ။ CreateThread/CreateRemoteThread အောက်မှာ ntdll က သုံးတဲ့ helper။"
why_use: "CreateRemoteThread က session မတူရင် ကျတတ်တဲ့ ကိစ္စမျိုးမှာ ဒါက ရတတ်လို့ injection/tool တွေမှာ မြင်ရတယ်။ ပုံမှန် program ဆို CreateThread ပဲ။"
related: [NtCreateThreadEx, RtlExitUserThread, NtOpenProcess]
pitfalls:
  - "Documented alternative: CreateThread (ကိုယ့် process) / CreateRemoteThread (တခြား process) — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "StartAddress က target process ထဲက လိပ်စာ ဖြစ်ရမယ် — ကိုယ့် process က function လိပ်စာ ပေးမိရင် crash တယ် (DLL base တူမှ ကံကောင်းတာ)။"
  - "MaximumStackSize/CommittedStackSize က phnt မှာ SIZE_T တန်ဖိုး တိုက်ရိုက် (pointer မဟုတ်ဘူး) — အဟောင်း prototype တွေမှာ PULONG လို့ မှားရေးထားတာ ရှိတယ်။ 0 ပေးရင် default။"
  - "ရတဲ့ thread handle ကို ပိတ်ရတယ်။ CreateSuspended=TRUE ဆို NtResumeThread နဲ့ ပြန်စရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, create user thread, remote thread]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlCreateUserThread(
  HANDLE                      ProcessHandle,
  PSECURITY_DESCRIPTOR        ThreadSecurityDescriptor,
  BOOLEAN                     CreateSuspended,
  ULONG                       ZeroBits,
  SIZE_T                      MaximumStackSize,
  SIZE_T                      CommittedStackSize,
  PUSER_THREAD_START_ROUTINE  StartAddress,
  PVOID                       Parameter,
  PHANDLE                     ThreadHandle,
  PCLIENT_ID                  ClientId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Thread ဆောက်မယ့် process ရဲ့ handle (PROCESS_CREATE_THREAD စတဲ့ access လို) |
| ThreadSecurityDescriptor | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PSECURITY_DESCRIPTOR | Security descriptor၊ ပုံမှန် NULL |
| CreateSuspended | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို ရပ်ထားတဲ့ အခြေအနေနဲ့ ဆောက် |
| ZeroBits | <span class="sal sal-in">[in]</span> | ULONG | Stack လိပ်စာ ကန့်သတ်ချက်၊ ပုံမှန် 0 |
| MaximumStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Stack အများဆုံး အရွယ်၊ 0 = default |
| CommittedStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Stack အစ commit အရွယ်၊ 0 = default |
| StartAddress | <span class="sal sal-in">[in]</span> | PUSER_THREAD_START_ROUTINE | Thread စမယ့် function လိပ်စာ (target process ထဲက) |
| Parameter | <span class="sal sal-in">[in]</span> | PVOID | Start function ကို ပေးမယ့် parameter |
| ThreadHandle | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PHANDLE | ဆောက်ရတဲ့ thread ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT)၊ မလိုရင် NULL |
| ClientId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PCLIENT_ID | Process/thread ID ပြန်ရေးပေးတယ်၊ မလိုရင် NULL |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### CreateSuspended

| Name | Hex | Meaning |
|---|---|---|
| `FALSE` | `0` | ချက်ချင်း စတယ် |
| `TRUE` | `1` | ရပ်ထားတယ် — NtResumeThread နဲ့ စရတယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Thread ဆောက်ပြီးပြီ |
| 0xC0000022 STATUS_ACCESS_DENIED | Process access မလောက်ဘူး / protected process |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter မမှန်ဘူး |

## Example

```c
HANDLE hThread;
NTSTATUS st = RtlCreateUserThread(NtCurrentProcess(), NULL,
    FALSE, 0, 0, 0, MyThreadProc, myParam, &hThread, NULL);
if (NT_SUCCESS(st)) {
    NtWaitForSingleObject(hThread, FALSE, NULL);
    NtClose(hThread);
}
```

## Malicious usage

**Attacker view** — Ntdll ထဲက ပိုနိမ့်တဲ့ thread-creation လမ်းကြောင်း — CreateRemoteThread / NtCreateThreadEx ကို ရှောင်ချင်တဲ့ injector တွေက သုံးကြတယ် (T1106 Native API, T1055.001)။ ရလဒ်ကတော့ အတူတူပဲ၊ target process ထဲမှာ thread အသစ် ပေါ်လာပြီး injected code ကနေ စတယ်။

**Defender view** — Kernel က thread ဖန်တီးတာကို မြင်နေတုန်းမို့ Sysmon Event 8 နဲ့ ETW Threat Intelligence မှာ ပေါ်တယ်။ StartAddress က private executable memory ဖြစ်နေတာ၊ source-target pair က ပုံမှန်မဟုတ်တာက အဓိက signal ပဲ။

Defense — thread creation ကို kernel telemetry (Sysmon 8 / ETW-TI) ကနေ စောင့်ကြည့်ပြီး API name အပေါ် မမှီခိုပါနဲ့။
