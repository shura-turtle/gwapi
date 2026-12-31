---
name: PAGE Protection
header: winnt.h (Windows.h)
summary: >-
  Memory page protection values — used with VirtualAlloc/VirtualProtect.
related: [VirtualAlloc, VirtualProtect, VirtualQuery, NtAllocateVirtualMemory, NtProtectVirtualMemory]
last_updated: "2026-12-31"
---

Pick one base protection and OR in modifier flags like PAGE_GUARD. The same values appear in MEMORY_BASIC_INFORMATION's Protect/AllocationProtect.

## Base protection

| Value | Name | Meaning |
|---|---|---|
| `0x01` | `PAGE_NOACCESS` | No access — touching faults |
| `0x02` | `PAGE_READONLY` | Read only |
| `0x04` | `PAGE_READWRITE` | Read and write |
| `0x08` | `PAGE_WRITECOPY` | Read; writes copy-on-write |
| `0x10` | `PAGE_EXECUTE` | Execute only |
| `0x20` | `PAGE_EXECUTE_READ` | Execute and read |
| `0x40` | `PAGE_EXECUTE_READWRITE` | Execute, read, write (RWX) |
| `0x80` | `PAGE_EXECUTE_WRITECOPY` | Execute with copy-on-write |

## Modifier flags

| Value | Name | Meaning |
|---|---|---|
| `0x100` | `PAGE_GUARD` | Guard page — one-shot exception on touch |
| `0x200` | `PAGE_NOCACHE` | Non-cached |
| `0x400` | `PAGE_WRITECOMBINE` | Write-combining |
| `0x40000000` | `PAGE_TARGETS_INVALID` | Not a valid CFG target |
| `0x40000000` | `PAGE_TARGETS_NO_UPDATE` | Do not update CFG targets |

## Pitfalls

- RWX (PAGE_EXECUTE_READWRITE) memory is something EDRs watch as an injection indicator (defensive).
- PAGE_GUARD is used for stack growth and guard-page tricks.
