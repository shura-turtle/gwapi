---
name: PEB
header: winternl.h (NT native, undocumented)
summary: >-
  Process Environment Block — process တစ်ခုရဲ့ user-mode အချက်အလက် အဓိက struct (undocumented)။
related: [NtQueryInformationProcess, IsDebuggerPresent, GetModuleHandleW]
last_updated: "2026-12-31"
---

Loader data (module စာရင်း)၊ process parameters (command line, image path)၊ heap pointer စတာတွေ ဒီမှာရှိတယ်။ NtQueryInformationProcess(ProcessBasicInformation) က PEB address ကို ပေးတယ်။ x64 မှာ GS:[0x60] ကနေ TEB ကနေတဆင့် ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
// Undocumented — layout changes between Windows versions.
// Selected x64 fields with offsets:
typedef struct _PEB {
  BYTE  InheritedAddressSpace;   // 0x00
  BYTE  ReadImageFileExecOptions;// 0x01
  BYTE  BeingDebugged;           // 0x02
  BYTE  BitField;                // 0x03
  HANDLE Mutant;                 // 0x08
  PVOID ImageBaseAddress;        // 0x10
  PVOID Ldr;                     // 0x18  PEB_LDR_DATA*
  PVOID ProcessParameters;       // 0x20  RTL_USER_PROCESS_PARAMETERS*
  PVOID SubSystemData;           // 0x28
  PVOID ProcessHeap;             // 0x30
  // ... many more fields
} PEB;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `BeingDebugged` | BYTE | Debugger ကပ်နေလား — IsDebuggerPresent က ဒါကို ဖတ်တယ် |
| `ImageBaseAddress` | PVOID | Exe load ဖြစ်တဲ့ base address |
| `Ldr` | PEB_LDR_DATA* | Load ထားတဲ့ module စာရင်း (InMemoryOrderModuleList စသည်) |
| `ProcessParameters` | RTL_USER_PROCESS_PARAMETERS* | Command line, image path, environment |
| `ProcessHeap` | PVOID | Default process heap |

## Pitfalls (သတိထားစရာ)

- Undocumented — Windows version အလိုက် field တွေ ပြောင်းတယ်။ Offset အသေနဲ့ မှီခိုရင် ကျိုးလွယ်တယ်။
- BeingDebugged ကို patch လုပ်တာ anti-debug trick ဟောင်း — defensive အမြင်နဲ့ သိထားသင့်တယ်။
- WOW64 process မှာ PEB32 က သပ်သပ် ရှိတယ်။
