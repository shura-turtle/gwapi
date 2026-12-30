---
title: "NtProtectVirtualMemory values"
api: "NtProtectVirtualMemory"
slug_ref: "ntprotectvirtualmemory"
---

## flNewProtect — all PAGE_* protections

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

Choose exactly one of the 8 basic protections. Modifiers are added with `|`. The value returned in `lpflOldProtect` is one of these same values.
