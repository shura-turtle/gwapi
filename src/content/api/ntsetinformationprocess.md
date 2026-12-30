---
name: NtSetInformationProcess
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  NtQueryInformationProcess ရဲ့ ပြောင်းပြန် — process အချက်အလက်/အပြုအမူကို သတ်မှတ်ပေးတယ်။ ဥပမာ debug port ဖြုတ်တာ၊ break-on-termination ထားတာ။
why_use: >-
  Anti-debug / protection research မှာ သုံးတယ်။ Win32 မှာ တိုက်ရိုက် equivalent မရှိဘူး။
related: [NtQueryInformationProcess]
pitfalls:
  - "Info class အများစုက privilege လိုတယ်။ Version အလိုက် class အသစ်တွေ တိုးလာတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwSetInformationProcess ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, set process information]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtSetInformationProcess(
  HANDLE           ProcessHandle,
  PROCESSINFOCLASS ProcessInformationClass,
  PVOID            ProcessInformation,
  ULONG            ProcessInformationLength
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ProcessHandle | HANDLE | ပစ်မှတ် process ရဲ့ လက်မှတ်နံပါတ် (handle) — NtOpenProcess / OpenProcess ကရတာ လက်မှတ်နံပါတ် (handle) |
| ProcessInformationClass | PROCESSINFOCLASS | ဘာသတ်မှတ်မလဲ ဆိုတဲ့ နံပါတ် |
| ProcessInformation | PVOID | သတ်မှတ်မယ့် တန်ဖိုးရှိတဲ့ buffer |
| ProcessInformationLength | ULONG | Buffer အရွယ်အစား |

## တန်ဖိုးများ

**[ProcessInformationClass တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntsetinformationprocess/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး။ ReturnLength ကြည့်ပြီး ပြန်ခေါ် |
