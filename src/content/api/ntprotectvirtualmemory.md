---
name: NtProtectVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  VirtualProtect/VirtualProtectEx ရဲ့ NT version။ Memory page protection ပြောင်းတယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို VirtualProtectEx ပဲ။
related: [NtAllocateVirtualMemory, NtQueryVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualProtectEx။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwProtectVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, protect, page]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtProtectVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   *BaseAddress,
  PSIZE_T RegionSize,
  ULONG   NewProtect,
  PULONG  OldProtect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> | PVOID* | ပြောင်းမယ့် address (page အစကို ဝိုင်းတယ်) |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | အရွယ်အစား |
| NewProtect | <span class="sal sal-in">[in]</span> | ULONG | PAGE_EXECUTE_READ စသဖြင့် |
| OldProtect | <span class="sal sal-out">[out]</span> | PULONG | အရင် protection ပြန်ပြောတယ် |

## Values

**[flNewProtect (PAGE_*) Values →](/gwapi/api/ntprotectvirtualmemory/values/)**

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
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |

## Malicious usage

**Attacker view** — VirtualProtectEx ရဲ့ NT version — ရေးထားတဲ့ payload ကို target ထဲမှာ executable ပြောင်းတာကို hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်တာ (T1055.001)။ RW→RX flip က loader တွေရဲ့ ပုံမှန် အဆင့်ပဲ။

**Defender view** — ETW Threat Intelligence က remote protection change ကို kernel ကနေ မြင်နိုင်ပြီး Sysmon 10 မှာ VM_OPERATION access ပေါ်တယ်။ Private memory executable ဖြစ်သွားပြီး အဲဒီက code run သွားတာနဲ့ တွဲမြင်ရင် အတည်ပြုနိုင်တယ်။

Defense — ETW-TI protection-change event တွေကို စောင့်ကြည့်ပြီး cross-process RW→RX flip ကို alert ထားပါ။
