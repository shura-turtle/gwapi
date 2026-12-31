---
name: MEM Allocation Type
header: winnt.h (Windows.h)
summary: >-
  Allocation type flags for VirtualAlloc/VirtualFree (MEM_COMMIT, etc.).
related: [VirtualAlloc, VirtualFree, VirtualQuery, NtAllocateVirtualMemory]
last_updated: "2026-12-31"
---

Reserve and commit are two steps — reserve address space first, then commit to back it with physical pages when needed.

## VirtualAlloc flags

| Value | Name | Meaning |
|---|---|---|
| `0x00001000` | `MEM_COMMIT` | Back with physical pages (commit charge) |
| `0x00002000` | `MEM_RESERVE` | Reserve address space only |
| `0x00080000` | `MEM_RESET` | Mark pages as reusable |
| `0x00100000` | `MEM_TOP_DOWN` | Allocate from the highest address down |
| `0x00200000` | `MEM_WRITE_WATCH` | Enable write tracking |
| `0x00400000` | `MEM_PHYSICAL` | For AWE physical mapping |
| `0x00800000` | `MEM_ROTATE` | Rotation (legacy) |
| `0x01000000` | `MEM_RESET_UNDO` | Undo MEM_RESET |
| `0x20000000` | `MEM_LARGE_PAGES` | Large pages (2 MB) — needs privilege |
| `0x80000000` | `MEM_4MB_PAGES` | 4 MB pages |
| `0x00040000` | `MEM_RESERVE_PLACEHOLDER` | Reserve a placeholder (VirtualAlloc2) |
| `0x00004000` | `MEM_REPLACE_PLACEHOLDER` | Replace a placeholder |

## VirtualFree flags

| Value | Name | Meaning |
|---|---|---|
| `0x00004000` | `MEM_DECOMMIT` | Release physical pages, keep the reservation |
| `0x00008000` | `MEM_RELEASE` | Release the whole reservation |
| `0x00000001` | `MEM_COALESCE_PLACEHOLDERS` | Coalesce placeholders (VirtualFreeEx) |
| `0x00000002` | `MEM_PRESERVE_PLACEHOLDER` | Preserve the placeholder |

## MEMORY_BASIC_INFORMATION State/Type

| Value | Name | Meaning |
|---|---|---|
| `0x00001000` | `MEM_COMMIT` | Committed region |
| `0x00002000` | `MEM_RESERVE` | Reserved region |
| `0x00010000` | `MEM_FREE` | Free address space |
| `0x00020000` | `MEM_PRIVATE` | Private memory (VirtualAlloc) |
| `0x00040000` | `MEM_MAPPED` | Mapped file/section |
| `0x01000000` | `MEM_IMAGE` | Loaded image (DLL/exe) |

## Pitfalls

- With MEM_RELEASE, dwSize must be 0 and the address must be the exact allocation base.
- MEM_COMMIT | MEM_RESERVE together is the most common call pattern.
