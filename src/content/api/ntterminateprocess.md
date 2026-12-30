---
name: NtTerminateProcess
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  TerminateProcess ရဲ့ NT version။ Process ကို exit code နဲ့ အတင်းပိတ်တယ်။ Handle က (HANDLE)-1 ဆိုရင် ကိုယ့်ကိုယ်ကို ပိတ်တယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို TerminateProcess / ExitProcess ပဲ သုံးသင့်တယ်။
related: [NtTerminateThread, NtClose]
pitfalls:
  - "Documented alternative: TerminateProcess။"
  - "အတင်းပိတ်တာ ဖြစ်လို့ target က cleanup လုပ်ချိန် မရဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwTerminateProcess ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, terminate process]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtTerminateProcess(
  HANDLE   ProcessHandle,
  NTSTATUS ExitStatus
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ProcessHandle | HANDLE | ပိတ်ချင်တဲ့ process ရဲ့ လက်မှတ်နံပါတ် (handle) |
| ExitStatus | NTSTATUS | Exit code အဖြစ် မှတ်မယ့် တန်ဖိုး |

## တန်ဖိုးများ

**[Return value တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntterminateprocess/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | လက်မှတ်နံပါတ် (handle) မှားတယ် / ပိတ်ပြီးသား |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

TerminateProcess ရဲ့ NT version — security tool တွေ ပိတ်တာကိုပဲ user-mode hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်တာ။ ကိုယ့် process ကို ကိုယ်ပိတ်တဲ့ ပုံစံလည်း anti-analysis အဖြစ် သုံးကြတယ်။

Kernel က process termination ကို မြင်တုန်းပဲ — Sysmon 10 ရဲ့ PROCESS_TERMINATE access၊ EDR tamper event တွေ။ API လမ်းကြောင်း ပြောင်းသွားတာက kernel telemetry ကို မရှောင်နိုင်ဘူး။

ကာကွယ်ရန် — kernel-level telemetry ကို အားကိုးပြီး security process ကို terminate access တောင်းတာကို alert ထားပါ။
