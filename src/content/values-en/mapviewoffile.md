---
title: "MapViewOfFile values"
api: "MapViewOfFile"
slug_ref: "mapviewoffile"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwDesiredAccess — all FILE_MAP_* values

| Name | Hex | Meaning |
|---|---|---|
| `FILE_MAP_COPY` | `0x00000001` | Map with copy-on-write |
| `FILE_MAP_WRITE` | `0x00000002` | Read+write map |
| `FILE_MAP_READ` | `0x00000004` | Read-only map |
| `FILE_MAP_ALL_ACCESS` | `0x000F001F` | All access |
| `FILE_MAP_EXECUTE` | `0x00000020` | Map with execute access |
| `FILE_MAP_LARGE_PAGES` | `0x20000000` | Map with large pages |
| `FILE_MAP_TARGETS_INVALID` | `0x40000000` | Do not mark as a CFG target |
| `SECTION_QUERY` | `0x0001` | Query section information |
| `SECTION_MAP_WRITE` | `0x0002` | Map for writing |
| `SECTION_MAP_READ` | `0x0004` | Map for reading |
| `SECTION_MAP_EXECUTE` | `0x0008` | Map for executing |
| `SECTION_EXTEND_SIZE` | `0x0010` | Extend the section size |
| `SECTION_MAP_EXECUTE_EXPLICIT` | `0x0020` | Explicitly request an execute map |
| `SECTION_ALL_ACCESS` | `0x000F001F` | All access |
