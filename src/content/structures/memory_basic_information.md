---
name: MEMORY_BASIC_INFORMATION
header: winnt.h (Windows.h)
summary: >-
  Memory region တစ်ခုရဲ့ base၊ အရွယ်အစား၊ state၊ protection ကို ဖော်ပြတဲ့ struct။
related: [VirtualQuery, VirtualQueryEx, VirtualAlloc, VirtualProtect]
last_updated: "2026-12-31"
---

VirtualQuery / VirtualQueryEx က ဖြည့်ပေးတယ်။ Process memory ကို scan လုပ်ဖို့၊ RWX region ရှာဖို့ အဓိက သုံးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _MEMORY_BASIC_INFORMATION {
  PVOID  BaseAddress;
  PVOID  AllocationBase;
  DWORD  AllocationProtect;
  WORD   PartitionId;
  SIZE_T RegionSize;
  DWORD  State;       // MEM_COMMIT / MEM_RESERVE / MEM_FREE
  DWORD  Protect;     // PAGE_READWRITE, PAGE_EXECUTE_READWRITE, ...
  DWORD  Type;        // MEM_IMAGE / MEM_MAPPED / MEM_PRIVATE
} MEMORY_BASIC_INFORMATION;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `BaseAddress` | PVOID | Region စတဲ့ address (page အလိုက် ညှိထားတယ်) |
| `AllocationBase` | PVOID | VirtualAlloc နဲ့ စခွဲခဲ့တဲ့ base address |
| `AllocationProtect` | DWORD | စခွဲတုန်းက protection |
| `PartitionId` | WORD | Memory partition ID (ပုံမှန် 0) |
| `RegionSize` | SIZE_T | ဒီ region ရဲ့ အရွယ်အစား (byte) — နောက် region က BaseAddress+RegionSize |
| `State` | DWORD | MEM_COMMIT (သုံးလို့ရ) / MEM_RESERVE / MEM_FREE |
| `Protect` | DWORD | လက်ရှိ protection — PAGE_* တန်ဖိုးများ |
| `Type` | DWORD | MEM_IMAGE (DLL/exe) / MEM_MAPPED (file map) / MEM_PRIVATE (heap/stack) |

## Pitfalls (သတိထားစရာ)

- MEM_PRIVATE + PAGE_EXECUTE_READWRITE region က shellcode/injection လက္ခဏာ — defender က ဒါကို ရှာတယ်။
- RegionSize က page အရွယ်ရဲ့ အဆများတယ် — တောင်းတဲ့ အရွယ်နဲ့ မတူတတ်ဘူး။
