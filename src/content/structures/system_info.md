---
name: SYSTEM_INFO
header: sysinfoapi.h (Windows.h)
summary: >-
  CPU အရေအတွက်၊ page size၊ processor architecture စတဲ့ စက်အချက်အလက် struct။
related: [GetSystemInfo, GetNativeSystemInfo, VirtualAlloc]
last_updated: "2026-12-31"
---

GetSystemInfo / GetNativeSystemInfo က ဖြည့်ပေးတယ်။ Page size နဲ့ allocation granularity က memory အလုပ်တွေမှာ လိုတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SYSTEM_INFO {
  union {
    DWORD dwOemId;
    struct { WORD wProcessorArchitecture; WORD wReserved; };
  };
  DWORD     dwPageSize;
  LPVOID    lpMinimumApplicationAddress;
  LPVOID    lpMaximumApplicationAddress;
  DWORD_PTR dwActiveProcessorMask;
  DWORD     dwNumberOfProcessors;
  DWORD     dwProcessorType;
  DWORD     dwAllocationGranularity;
  WORD      wProcessorLevel;
  WORD      wProcessorRevision;
} SYSTEM_INFO;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `wProcessorArchitecture` | WORD | CPU architecture — PROCESSOR_ARCHITECTURE_AMD64 (9) / ARM64 (12) စသည် |
| `dwPageSize` | DWORD | Memory page အရွယ်အစား (ပုံမှန် 4096) |
| `lpMinimumApplicationAddress` | LPVOID | User-mode address အနိမ့်ဆုံး |
| `lpMaximumApplicationAddress` | LPVOID | User-mode address အမြင့်ဆုံး |
| `dwActiveProcessorMask` | DWORD_PTR | အလုပ်လုပ်နေတဲ့ CPU တွေရဲ့ bitmask |
| `dwNumberOfProcessors` | DWORD | CPU (logical) အရေအတွက် |
| `dwProcessorType` | DWORD | ခေတ်ဟောင်း processor type |
| `dwAllocationGranularity` | DWORD | VirtualAlloc address စရမယ့် အကွာအဝေး (ပုံမှန် 65536) |
| `wProcessorLevel / wProcessorRevision` | WORD | CPU level/revision |

## Pitfalls (သတိထားစရာ)

- WOW64 (32-bit app on 64-bit Windows) မှာ GetSystemInfo က 32-bit လို ပြတယ် — တကယ့် architecture လိုရင် GetNativeSystemInfo သုံး။
- dwNumberOfProcessors က logical CPU — thread pool အရွယ်အတွက် သုံးတယ်။
