---
name: NtWriteVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  WriteProcessMemory ရဲ့ NT version။ တခြား process memory ထဲ ရေးတယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို WriteProcessMemory ပဲ။
related: [NtReadVirtualMemory, NtAllocateVirtualMemory]
pitfalls:
  - "Documented alternative: WriteProcessMemory။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwWriteVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, write memory]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtWriteVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   BaseAddress,
  PVOID   Buffer,
  SIZE_T  BufferSize,
  PSIZE_T NumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | Target ထဲက ရေးမယ့် address |
| Buffer | <span class="sal sal-in">[in]</span> | PVOID | ရေးမယ့် data |
| BufferSize | <span class="sal sal-in">[in]</span> | SIZE_T | Byte အရေအတွက် |
| NumberOfBytesWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSIZE_T | တကယ်ရေးရတဲ့ အရေအတွက်၊ မလိုရင် NULL |

## Values

**[Return value Values →](/gwapi/api/ntwritevirtualmemory/values/)**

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
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000005 STATUS_ACCESS_VIOLATION | Address မှားတယ် / ရေးခွင့်မရှိဘူး |
| 0x8000000D STATUS_PARTIAL_COPY | တစ်စိတ်တစ်ပိုင်းပဲ ရေးရတယ် |

## Malicious usage

**Attacker view** — WriteProcessMemory ရဲ့ NT version — injected code ကို target memory ထဲ ရေးတာကို hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်တာ (T1055.001 / T1055.012)။ Direct syscall သုံးတဲ့ loader တွေမှာ အသုံးများတယ်။

**Defender view** — Kernel telemetry မှာ မြင်သာတုန်းပဲ — ETW Threat Intelligence ရဲ့ cross-process write event၊ Sysmon 10 မှာ VM_WRITE access။ ရေးပြီးရင် protection flip ဒါမှမဟုတ် remote thread (Sysmon 8) လိုက်လာတတ်တယ်။

Defense — cross-process write ကို ETW-TI / EDR နဲ့ monitor လုပ်ပြီး Sysmon 8+10 chain နဲ့ တွဲ alert လုပ်ပါ။
