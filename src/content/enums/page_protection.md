---
name: PAGE Protection
header: winnt.h (Windows.h)
summary: >-
  Memory page ရဲ့ protection တန်ဖိုးတွေ — VirtualAlloc/VirtualProtect မှာ သုံးတယ်။
related: [VirtualAlloc, VirtualProtect, VirtualQuery, NtAllocateVirtualMemory, NtProtectVirtualMemory]
last_updated: "2026-12-31"
---

အခြေခံ protection တစ်ခုကို ရွေးပြီး modifier flag (PAGE_GUARD စသည်) ပေါင်းထည့်တယ်။ MEMORY_BASIC_INFORMATION ရဲ့ Protect/AllocationProtect မှာလည်း ဒီတန်ဖိုးတွေ ပါတယ်။

## Base protection

| Value | Name | Meaning |
|---|---|---|
| `0x01` | `PAGE_NOACCESS` | ဘာမှ မရ — ထိရင် access violation |
| `0x02` | `PAGE_READONLY` | ဖတ်ပဲ ရတယ် |
| `0x04` | `PAGE_READWRITE` | ဖတ်+ရေး ရတယ် |
| `0x08` | `PAGE_WRITECOPY` | ဖတ် ရတယ်၊ ရေးရင် copy ခွဲတယ် (COW) |
| `0x10` | `PAGE_EXECUTE` | Execute ပဲ |
| `0x20` | `PAGE_EXECUTE_READ` | Execute + ဖတ် |
| `0x40` | `PAGE_EXECUTE_READWRITE` | Execute + ဖတ် + ရေး (RWX) |
| `0x80` | `PAGE_EXECUTE_WRITECOPY` | Execute + COW |

## Modifier flags

| Value | Name | Meaning |
|---|---|---|
| `0x100` | `PAGE_GUARD` | Guard page — ထိရင် exception တစ်ခါ |
| `0x200` | `PAGE_NOCACHE` | Cache မလုပ် |
| `0x400` | `PAGE_WRITECOMBINE` | Write-combining |
| `0x40000000` | `PAGE_TARGETS_INVALID` | CFG target အဖြစ် မသတ်မှတ် |
| `0x40000000` | `PAGE_TARGETS_NO_UPDATE` | CFG target update မလုပ် |

## Pitfalls (သတိထားစရာ)

- RWX (PAGE_EXECUTE_READWRITE) memory က shellcode/injection ရဲ့ လက္ခဏာ တစ်ခုအဖြစ် EDR တွေ စောင့်ကြည့်တယ် (defensive)။
- PAGE_GUARD က stack ကြီးလာဖို့နဲ့ guard page trick တွေမှာ သုံးတယ်။
