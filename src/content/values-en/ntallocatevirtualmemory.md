---
title: "NtAllocateVirtualMemory values"
api: "NtAllocateVirtualMemory"
slug_ref: "ntallocatevirtualmemory"
---

All the values used on this page are collected here — no need to look elsewhere.

## flAllocationType — MEM_* values

| Name | Hex | Meaning |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | Commit the region so it can actually be used (takes space in RAM/pagefile) |
| `MEM_RESERVE` | `0x00002000` | Reserve address space only; nothing is actually backed yet |
| `MEM_REPLACE_PLACEHOLDER` | `0x00004000` | Replace a placeholder region with a real allocation |
| `MEM_RESERVE_PLACEHOLDER` | `0x00040000` | Reserve as a placeholder (can be split later) |
| `MEM_RESET` | `0x00080000` | Say the pages' data is no longer needed (the region stays) |
| `MEM_TOP_DOWN` | `0x00100000` | Search for space starting from the highest address |
| `MEM_WRITE_WATCH` | `0x00200000` | Track which pages get written (check with GetWriteWatch) |
| `MEM_PHYSICAL` | `0x00400000` | Physical pages directly (uses AWE; needs SeLockMemoryPrivilege) |
| `MEM_ROTATE` | `0x00800000` | Rotate physical pages (uses AWE) |
| `MEM_RESET_UNDO` | `0x01000000` | Try to undo a MEM_RESET |
| `MEM_LARGE_PAGES` | `0x20000000` | Allocate with large pages (2MB). Needs SeLockMemoryPrivilege |
| `MEM_4MB_PAGES` | `0x80000000` | 4MB pages (driver/special use) |

Usually `MEM_COMMIT | MEM_RESERVE` = `0x3000` are used together.

## flProtect — all PAGE_* protections

| Name | Hex | Meaning |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | No access at all — touching it raises an access violation |
| `PAGE_READONLY` | `0x02` | Read only |
| `PAGE_READWRITE` | `0x04` | Read + write (the most common) |
| `PAGE_WRITECOPY` | `0x08` | Readable; writing splits off a fresh copy (copy-on-write) |
| `PAGE_EXECUTE` | `0x10` | Can only run as code; cannot even be read |
| `PAGE_EXECUTE_READ` | `0x20` | Run + read (typical for a code section) |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Run + read + write, all of it (RWX — suspicious from a security standpoint) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Run + read; writing splits off a copy |
| `PAGE_GUARD` | `0x100` | Modifier — touching it raises a one-time exception and the guard disappears (used for stack growth) |
| `PAGE_NOCACHE` | `0x200` | Modifier — do not use the CPU cache (for device memory) |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — combine writes and flush them at once (for video memory) |
| `PAGE_TARGETS_INVALID` | `0x40000000` | Modifier — do not mark as a CFG (Control Flow Guard) target |
| `PAGE_TARGETS_NO_UPDATE` | `0x40000000` | Modifier — do not update the CFG target list (same value as the one above) |
| `PAGE_ENCLAVE_THREAD_CONTROL` | `0x80000000` | Modifier — Enclave thread control page |
| `PAGE_ENCLAVE_UNVALIDATED` | `0x20000000` | Modifier — do not validate the enclave page |

Choose exactly one of the 8 basic protections. `PAGE_GUARD` / `PAGE_NOCACHE` / `PAGE_WRITECOMBINE` are added as modifiers with `|`.
