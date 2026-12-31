---
name: MEM Allocation Type
header: winnt.h (Windows.h)
summary: >-
  VirtualAlloc/VirtualFree ရဲ့ allocation type flag တွေ (MEM_COMMIT စသည်)။
related: [VirtualAlloc, VirtualFree, VirtualQuery, NtAllocateVirtualMemory]
last_updated: "2026-12-31"
---

Reserve နဲ့ commit က အဆင့်နှစ်ဆင့် — address space ကို အရင် reserve လုပ်၊ လိုမှ commit လုပ်ပြီး physical page ချိတ်တယ်။

## VirtualAlloc flags

| Value | Name | Meaning |
|---|---|---|
| `0x00001000` | `MEM_COMMIT` | Physical page ချိတ် (commit charge တက်) |
| `0x00002000` | `MEM_RESERVE` | Address space ပဲ ချန်ထား |
| `0x00080000` | `MEM_RESET` | Page တွေ ပြန်သုံးဖို့ အမှတ်အသား |
| `0x00100000` | `MEM_TOP_DOWN` | အမြင့်ဆုံး address ကနေ ချ |
| `0x00200000` | `MEM_WRITE_WATCH` | Write tracking ဖွင့် |
| `0x00400000` | `MEM_PHYSICAL` | Physical page ချိတ်ဖို့ (AWE) |
| `0x00800000` | `MEM_ROTATE` | Rotation (ခေတ်ဟောင်း) |
| `0x01000000` | `MEM_RESET_UNDO` | MEM_RESET ပြန်ဖျက် |
| `0x20000000` | `MEM_LARGE_PAGES` | Large page (2 MB) — privilege လိုတယ် |
| `0x80000000` | `MEM_4MB_PAGES` | 4 MB page |
| `0x00040000` | `MEM_RESERVE_PLACEHOLDER` | Placeholder reserve (VirtualAlloc2) |
| `0x00004000` | `MEM_REPLACE_PLACEHOLDER` | Placeholder ကို အစားထိုး |

## VirtualFree flags

| Value | Name | Meaning |
|---|---|---|
| `0x00004000` | `MEM_DECOMMIT` | Physical page ပြန်လွှတ် — address space ကျန် |
| `0x00008000` | `MEM_RELEASE` | Address space တစ်ခုလုံး လွှတ် |
| `0x00000001` | `MEM_COALESCE_PLACEHOLDERS` | Placeholder တွေ ပေါင်း (VirtualFreeEx) |
| `0x00000002` | `MEM_PRESERVE_PLACEHOLDER` | Placeholder ထိန်းထား |

## MEMORY_BASIC_INFORMATION State/Type

| Value | Name | Meaning |
|---|---|---|
| `0x00001000` | `MEM_COMMIT` | Commit ထားတဲ့ region |
| `0x00002000` | `MEM_RESERVE` | Reserve ပဲ ထားတဲ့ region |
| `0x00010000` | `MEM_FREE` | လွတ်နေတဲ့ address space |
| `0x00020000` | `MEM_PRIVATE` | Private memory (VirtualAlloc) |
| `0x00040000` | `MEM_MAPPED` | Mapped file/section |
| `0x01000000` | `MEM_IMAGE` | Load ထားတဲ့ image (DLL/exe) |

## Pitfalls (သတိထားစရာ)

- MEM_RELEASE နဲ့ လွှတ်ရင် dwSize က 0 ထားရပြီး address က allocation စတဲ့နေရာ အတိအကျ ဖြစ်ရမယ်။
- MEM_COMMIT | MEM_RESERVE ကို တစ်ခါတည်း ပေါင်းခေါ်လို့ရတယ် — အများဆုံး သုံးတဲ့ ပုံစံ။
