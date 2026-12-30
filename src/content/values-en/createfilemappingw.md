---
title: "CreateFileMappingW values"
api: "CreateFileMappingW"
slug_ref: "createfilemappingw"
---

All the values used on this page are collected here — no need to look elsewhere.

## flProtect — PAGE_* and SEC_* flags

| Name | Hex | Meaning |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | No access at all |
| `PAGE_READONLY` | `0x02` | Read-only |
| `PAGE_READWRITE` | `0x04` | Read + write |
| `PAGE_WRITECOPY` | `0x08` | Read; a write makes a private copy |
| `PAGE_EXECUTE` | `0x10` | Execute only |
| `PAGE_EXECUTE_READ` | `0x20` | Execute + read |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Execute + read + write (RWX) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Execute + read; a write makes a private copy |
| `PAGE_GUARD` | `0x100` | Modifier — touching it raises a one-time exception |
| `PAGE_NOCACHE` | `0x200` | Modifier — do not use the cache |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — writes are combined and written all at once |
| `SEC_COMMIT` | `0x08000000` | Committed (the usual case) |
| `SEC_IMAGE` | `0x01000000` | Map as an exe/DLL image |
| `SEC_PROTECTED_IMAGE` | `0x02000000` | Map as a protected image |
| `SEC_RESERVE` | `0x04000000` | Reserved only |
| `SEC_NOCACHE` | `0x10000000` | Do not use the cache (combine with PAGE_NOCACHE) |
| `SEC_WRITECOMBINE` | `0x40000000` | Write-combine (combine with PAGE_WRITECOMBINE) |
| `SEC_LARGE_PAGES` | `0x80000000` | Use large pages |
| `SEC_IMAGE_NO_EXECUTE` | `0x11000000` | Map as an image, but it cannot be executed |

## Related access — SECTION_* / FILE_MAP_*

| Name | Hex | Meaning |
|---|---|---|
| `FILE_MAP_COPY` | `0x00000001` | Map with copy-on-write |
| `FILE_MAP_WRITE` | `0x00000002` | Map read+write |
| `FILE_MAP_READ` | `0x00000004` | Map read-only |
| `FILE_MAP_ALL_ACCESS` | `0x000F001F` | All permissions |
| `FILE_MAP_EXECUTE` | `0x00000020` | Map with execute permission |
| `FILE_MAP_LARGE_PAGES` | `0x20000000` | Map with large pages |
| `FILE_MAP_TARGETS_INVALID` | `0x40000000` | Do not mark as a CFG target |
| `SECTION_QUERY` | `0x0001` | Permission to query section information |
| `SECTION_MAP_WRITE` | `0x0002` | Permission to map for writing |
| `SECTION_MAP_READ` | `0x0004` | Permission to map for reading |
| `SECTION_MAP_EXECUTE` | `0x0008` | Permission to map for execution |
| `SECTION_EXTEND_SIZE` | `0x0010` | Permission to extend the section size |
| `SECTION_MAP_EXECUTE_EXPLICIT` | `0x0020` | Explicitly request an execute mapping |
| `SECTION_ALL_ACCESS` | `0x000F001F` | All permissions |
