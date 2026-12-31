---
name: NtSetInformationThread
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Thread ရဲ့ အချက်အလက်/အပြုအမူ ပြောင်းတယ် — priority၊ affinity၊ နာမည်၊ debugger ကနေ ဖျောက်တာ စသဖြင့်။ ဘာပြောင်းမလဲ ဆိုတာ info class က ဆုံးဖြတ်တယ်။"
why_use: "Win32 မှာ မရတဲ့ အရာတွေ — ThreadHideFromDebugger (anti-debug), I/O priority, page priority စသဖြင့်။"
related: [NtQueryInformationThread, NtAlertThread, NtOpenThread]
pitfalls:
  - "Documented alternative: အလုပ်အလိုက်: SetThreadPriority, SetThreadAffinityMask, SetThreadDescription (နာမည်) — documented နည်းလမ်းတွေ။"
  - "ThreadHideFromDebugger (17) က တစ်ခါ သတ်မှတ်ပြီးရင် ပြန်ဖျက်လို့မရဘူး — debugger က အဲဒီ thread ရဲ့ event တွေ မမြင်တော့ဘူး။"
  - "Class တိုင်းက set ရတာ မဟုတ်ဘူး — query သီးသန့် class ပေးရင် ကျတယ်။ Buffer အရွယ်လည်း class အလိုက် အတိအကျ လိုတယ်။"
  - "THREAD_SET_INFORMATION access လိုတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetInformationThread ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, set thread information, hide from debugger, priority]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationThread(
  HANDLE          ThreadHandle,
  THREADINFOCLASS ThreadInformationClass,
  PVOID           ThreadInformation,
  ULONG           ThreadInformationLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Thread ရဲ့ handle (THREAD_SET_INFORMATION ပါရမယ်) |
| ThreadInformationClass | <span class="sal sal-in">[in]</span> | THREADINFOCLASS | ဘာပြောင်းမလဲ — အောက်က တန်ဖိုးများ ကြည့် |
| ThreadInformation | <span class="sal sal-in">[in]</span> | PVOID | သတ်မှတ်မယ့် တန်ဖိုး ထည့်ထားတဲ့ buffer/struct |
| ThreadInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (byte) |

## Values

**[ThreadInformationClass Values →](/gwapi/api/ntsetinformationthread/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြောင်းပြီးပြီ |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Class မမှန်ဘူး / set လုပ်လို့မရတဲ့ class |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး |

## Example

```c
// လက်ရှိ thread ကို debugger ကနေ ဖျောက်တာ (anti-debug)
NTSTATUS st = NtSetInformationThread(NtCurrentThread(),
    ThreadHideFromDebugger, NULL, 0);
```
