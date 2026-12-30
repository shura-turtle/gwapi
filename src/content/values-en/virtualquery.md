---
title: "VirtualQuery Values"
api: "VirtualQuery"
slug_ref: "virtualquery"
---

## MEMORY_BASIC_INFORMATION.State

| Name | Hex | Meaning |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | Committed and usable |
| `MEM_RESERVE` | `0x00002000` | Only reserved — touching it crashes |
| `MEM_FREE` | `0x00010000` | Free — nothing there |

## MEMORY_BASIC_INFORMATION.Type

| Name | Hex | Meaning |
|---|---|---|
| `MEM_PRIVATE` | `0x00020000` | Memory private to your own process |
| `MEM_MAPPED` | `0x00040000` | Mapped from a file mapping |
| `MEM_IMAGE` | `0x01000000` | Mapped from a DLL/exe image |

## Protect / AllocationProtect — PAGE_*

| Name | Hex | Meaning |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | Nothing allowed — touching it raises an access violation |
| `PAGE_READONLY` | `0x02` | Read only |
| `PAGE_READWRITE` | `0x04` | Read + write (most commonly used) |
| `PAGE_WRITECOPY` | `0x08` | Readable; writing splits off a new copy (copy-on-write) |
| `PAGE_EXECUTE` | `0x10` | Can only run as code, can't even be read |
| `PAGE_EXECUTE_READ` | `0x20` | Run + read (normal for a code section) |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Run + read + write, everything (RWX — suspicious from a security standpoint) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Run + read; writing splits off a copy |
| `PAGE_GUARD` | `0x100` | Modifier — touching it raises a one-time exception and the guard disappears (used to grow the stack) |
| `PAGE_NOCACHE` | `0x200` | Modifier — don't use the CPU cache (for device memory) |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — batch writes together and write them at once (for video memory) |
| `PAGE_TARGETS_INVALID` | `0x40000000` | Modifier — don't mark it as a CFG (Control Flow Guard) target |
| `PAGE_TARGETS_NO_UPDATE` | `0x40000000` | Modifier — don't update the CFG target list (same value as the one above) |
| `PAGE_ENCLAVE_THREAD_CONTROL` | `0x80000000` | Modifier — Enclave thread control page |
| `PAGE_ENCLAVE_UNVALIDATED` | `0x20000000` | Modifier — Don't validate the enclave page |
