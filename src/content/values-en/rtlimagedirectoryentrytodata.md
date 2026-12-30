---
title: "RtlImageDirectoryEntryToData values"
api: "RtlImageDirectoryEntryToData"
slug_ref: "rtlimagedirectoryentrytodata"
---

All the values used on this page are collected here — no need to look elsewhere.

## DirectoryEntry — IMAGE_DIRECTORY_ENTRY_*

| Name | Hex | Meaning |
|---|---|---|
| `IMAGE_DIRECTORY_ENTRY_EXPORT` | `0` | Export table — the functions it exports |
| `IMAGE_DIRECTORY_ENTRY_IMPORT` | `1` | Import table — the DLLs/functions it uses |
| `IMAGE_DIRECTORY_ENTRY_RESOURCE` | `2` | Resources (icon, dialog, string) |
| `IMAGE_DIRECTORY_ENTRY_EXCEPTION` | `3` | Exception table (.pdata, x64) |
| `IMAGE_DIRECTORY_ENTRY_SECURITY` | `4` | Certificate / signature |
| `IMAGE_DIRECTORY_ENTRY_BASERELOC` | `5` | Relocation table |
| `IMAGE_DIRECTORY_ENTRY_DEBUG` | `6` | Debug information |
| `IMAGE_DIRECTORY_ENTRY_ARCHITECTURE` | `7` | Architecture-specific |
| `IMAGE_DIRECTORY_ENTRY_GLOBALPTR` | `8` | Global pointer |
| `IMAGE_DIRECTORY_ENTRY_TLS` | `9` | TLS table |
| `IMAGE_DIRECTORY_ENTRY_LOAD_CONFIG` | `10` | Load config |
| `IMAGE_DIRECTORY_ENTRY_BOUND_IMPORT` | `11` | Bound import |
| `IMAGE_DIRECTORY_ENTRY_IAT` | `12` | Import address table |
| `IMAGE_DIRECTORY_ENTRY_DELAY_IMPORT` | `13` | Delay-load import |
| `IMAGE_DIRECTORY_ENTRY_COM_DESCRIPTOR` | `14` | .NET metadata |
