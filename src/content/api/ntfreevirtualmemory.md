---
name: NtFreeVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  VirtualFree/VirtualFreeEx ရဲ့ NT version။ ယူထားတဲ့ memory ပြန်လွှတ်တယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို VirtualFreeEx ပဲ။
related: [NtAllocateVirtualMemory]
pitfalls:
  - "Documented alternative: VirtualFreeEx။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwFreeVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, virtual memory, free]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtFreeVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   *BaseAddress,
  PSIZE_T RegionSize,
  ULONG   FreeType
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> | PVOID* | လွှတ်မယ့် address |
| RegionSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | MEM_RELEASE ဆိုရင် 0 ထားရတယ် |
| FreeType | <span class="sal sal-in">[in]</span> | ULONG | MEM_RELEASE (အကုန်လွှတ်) / MEM_DECOMMIT (page ပဲ လွှတ်) |

## Values


### dwFreeType — MEM_* တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MEM_DECOMMIT` | `0x00004000` | Commit လုပ်ထားတာ ပြန်ရုပ် — data ပျောက်တယ်၊ address နေရာက reserve ဆက်ရှိတယ် |
| `MEM_RELEASE` | `0x00008000` | နေရာတစ်ခုလုံး ပြန်ပေး — reserve + commit အကုန် ပျောက်တယ်။ dwSize က 0 ဖြစ်ရမယ် |
| `MEM_COALESCE_PLACEHOLDERS` | `0x00000001` | Placeholder တွေကို ပြန်ပေါင်းပေး (MEM_RELEASE နဲ့ တွဲ) |
| `MEM_PRESERVE_PLACEHOLDER` | `0x00000002` | Placeholder ကို ဆက်ထားခဲ့ (MEM_RELEASE နဲ့ တွဲ) |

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
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |
