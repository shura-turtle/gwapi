---
name: NtAllocateVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  VirtualAlloc/VirtualAllocEx ရဲ့ NT version။ Process တစ်ခုရဲ့ memory ထဲ နေရာယူတယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို VirtualAllocEx ပဲ။
related: [NtFreeVirtualMemory, NtProtectVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualAllocEx။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwAllocateVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, virtual memory, allocate]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAllocateVirtualMemory(
  HANDLE    ProcessHandle,
  PVOID     *BaseAddress,
  ULONG_PTR ZeroBits,
  PSIZE_T   RegionSize,
  ULONG     AllocationType,
  ULONG     Protect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | PVOID* | IN: လိုချင်တဲ့ address (ပုံမှန် NULL), OUT: ရတဲ့ address |
| ZeroBits | <span class="sal sal-in">[in]</span> | ULONG_PTR | ပုံမှန် 0 |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | IN: တောင်းတဲ့ အရွယ်အစား, OUT: တကယ်ရတဲ့ အရွယ်အစား (page အလိုက် ဝိုင်းထားတယ်) |
| AllocationType | <span class="sal sal-in">[in]</span> | ULONG | MEM_COMMIT | MEM_RESERVE စသဖြင့် |
| Protect | <span class="sal sal-in">[in]</span> | ULONG | PAGE_READWRITE စသဖြင့် |

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/api/ntallocatevirtualmemory/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း (64-bit Windows မှာ 64-bit) |
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |
| 0xC0000017 STATUS_NO_MEMORY | Memory မလောက်ဘူး |

## Malicious usage

**Attacker view** — VirtualAllocEx ရဲ့ NT version — တခြား process ထဲ executable memory တောင်းတာကို hook ရှောင်ပြီး (T1106) လုပ်တဲ့ လမ်းကြောင်း၊ injection chain (T1055.001) ရဲ့ အဆင့်တစ်ခုပဲ။ ကိုယ့် process ထဲ RWX တောင်းတာလည်း shellcode loader တွေက သုံးတယ်။

**Defender view** — ETW Threat Intelligence က remote allocation ကို kernel ကနေ မှတ်နိုင်ပြီး Sysmon 10 မှာ VM_OPERATION access ပေါ်တယ်။ Target ထဲမှာ private RWX region ပေါ်လာပြီး thread / APC လိုက်လာရင် chain ရှင်းပြီ။

Defense — ETW-TI allocation event နဲ့ Sysmon 10 ကို တွဲကြည့်ပြီး cross-process RWX allocation ကို alert ထားပါ။
