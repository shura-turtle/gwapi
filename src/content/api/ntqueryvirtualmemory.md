---
name: NtQueryVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  VirtualQuery/VirtualQueryEx ရဲ့ NT version။ Memory region အချက်အလက် (state, protection, type) မေးတယ်။
why_use: >-
  Memory map စစ်တာ၊ injected region ရှာတာမှာ သုံးတယ်။ ပုံမှန်ဆို VirtualQueryEx ပဲ။
related: [NtProtectVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualQueryEx။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, virtual query, memory map]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryVirtualMemory(
  HANDLE                   ProcessHandle,
  PVOID                    BaseAddress,
  MEMORY_INFORMATION_CLASS MemoryInformationClass,
  PVOID                    MemoryInformation,
  SIZE_T                   MemoryInformationLength,
  PSIZE_T                  ReturnLength
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ProcessHandle | HANDLE | ပစ်မှတ် process ရဲ့ လက်မှတ်နံပါတ် (handle) — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | PVOID | မေးချင်တဲ့ address |
| MemoryInformationClass | MEMORY_INFORMATION_CLASS | 0 = MemoryBasicInformation |
| MemoryInformation | PVOID | အဖြေ buffer (MEMORY_BASIC_INFORMATION) |
| MemoryInformationLength | SIZE_T | Buffer အရွယ်အစား |
| ReturnLength | PSIZE_T | တကယ်လိုတဲ့ အရွယ်အစား၊ မလိုရင် NULL |

## တန်ဖိုးများ

**[MemoryInformationClass တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntqueryvirtualmemory/values/)**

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
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး။ ReturnLength ကြည့်ပြီး ပြန်ခေါ် |
