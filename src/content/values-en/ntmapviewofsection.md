---
title: "NtMapViewOfSection values"
api: "NtMapViewOfSection"
slug_ref: "ntmapviewofsection"
---

All the values used on this page are collected here — no need to look elsewhere.

## InheritDisposition — whether the child inherits

| Name | Hex | Meaning |
|---|---|---|
| `ViewShare` | `0x1 (1)` | A child process inherits this view |
| `ViewUnmap` | `0x2 (2)` | The child does not inherit it |

## AllocationType — MEM_*

| Name | Hex | Meaning |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | Commit it |
| `MEM_RESERVE` | `0x00002000` | Reserve it |
| `MEM_TOP_DOWN` | `0x00100000` | Search from a high address |
| `MEM_DIFFERENT_IMAGE_FORMAT_OK` | `0x00800000` | A different image format is OK |

## Win32Protect — PAGE_*

| Name | Hex | Meaning |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | No access at all |
| `PAGE_READONLY` | `0x02` | Read only |
| `PAGE_READWRITE` | `0x04` | Read + write |
| `PAGE_WRITECOPY` | `0x08` | Read; writing splits off a copy |
| `PAGE_EXECUTE` | `0x10` | Run only |
| `PAGE_EXECUTE_READ` | `0x20` | Run + read |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Run + read + write (RWX) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Run + read; writing splits off a copy |
| `PAGE_GUARD` | `0x100` | Modifier — one-time exception when touched |
| `PAGE_NOCACHE` | `0x200` | Modifier — no cache |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — combine writes and flush at once |
