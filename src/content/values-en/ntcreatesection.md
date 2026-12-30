---
title: "NtCreateSection values"
api: "NtCreateSection"
slug_ref: "ntcreatesection"
---

All the values used on this page are collected here — no need to look elsewhere.

## SectionPageProtection — PAGE_* and SEC_*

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
| `SEC_COMMIT` | `0x08000000` | Committed (normal) |
| `SEC_IMAGE` | `0x01000000` | Map as an exe/DLL image |
| `SEC_PROTECTED_IMAGE` | `0x02000000` | Map as a protected image |
| `SEC_RESERVE` | `0x04000000` | Reserved only |
| `SEC_NOCACHE` | `0x10000000` | No cache (combine with PAGE_NOCACHE) |
| `SEC_WRITECOMBINE` | `0x40000000` | Write-combine (combine with PAGE_WRITECOMBINE) |
| `SEC_LARGE_PAGES` | `0x80000000` | Use large pages |
| `SEC_IMAGE_NO_EXECUTE` | `0x11000000` | Map as an image but not executable |

## DesiredAccess — SECTION_*

| Name | Hex | Meaning |
|---|---|---|
| `FILE_MAP_COPY` | `0x00000001` | Map with copy-on-write |
| `FILE_MAP_WRITE` | `0x00000002` | Map read+write |
| `FILE_MAP_READ` | `0x00000004` | Map read-only |
| `FILE_MAP_ALL_ACCESS` | `0x000F001F` | All rights |
| `FILE_MAP_EXECUTE` | `0x00000020` | Map with execute access |
| `FILE_MAP_LARGE_PAGES` | `0x20000000` | Map with large pages |
| `FILE_MAP_TARGETS_INVALID` | `0x40000000` | Do not mark as a CFG target |
| `SECTION_QUERY` | `0x0001` | Query section information |
| `SECTION_MAP_WRITE` | `0x0002` | Map for writing |
| `SECTION_MAP_READ` | `0x0004` | Map for reading |
| `SECTION_MAP_EXECUTE` | `0x0008` | Map for execution |
| `SECTION_EXTEND_SIZE` | `0x0010` | Extend the section size |
| `SECTION_MAP_EXECUTE_EXPLICIT` | `0x0020` | Explicitly request an execute map |
| `SECTION_ALL_ACCESS` | `0x000F001F` | All rights |
