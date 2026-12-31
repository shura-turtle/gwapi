---
title: "What is PE File (EXE/DLL)"
description: "PE is the EXE/DLL format: code plus how to load it and which DLLs it needs."
---

**PE (Portable Executable) is the Windows EXE/DLL format** — code plus loading info, needed DLLs, entry point.

| Section | Holds |
|---|---|
| .text | Running code (machine instructions) |
| .data | Global variables with values |
| .rdata | Read-only data: strings, import table |
| .rsrc | Icons, images, dialog layouts |
| .reloc | Addresses to fix if loaded elsewhere |

|  | Meaning |
|---|---|
| Import | "I need CreateFileW from kernel32.dll" — Windows connects at load |
| Export | A DLL announcing its functions |
| Entry point | Where code starts; for an EXE, leads to main |

File starts with "MZ", then the "PE" signature and real header. Visible in any hex editor.

- EXE and DLL share the format; a DLL can't run alone.
- 32-bit ≠ 64-bit PE: a 64-bit program can't load a 32-bit DLL.
- The import list hints what a program can do — start of reverse engineering.

## Related APIs

[LoadLibraryW](/gwapi/en/api/loadlibraryw/) · [GetProcAddress](/gwapi/en/api/getprocaddress/) · [GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) · [What is a DLL](/gwapi/en/guides/what-is-a-dll/)
