---
title: "What is PE File (EXE/DLL)"
description: "PE (Portable Executable) is the format of Windows EXE and DLL files, holding not just code but how to load it and which DLLs it needs."
---

**PE (Portable Executable) is the format of Windows EXE and DLL files.** A file holds more than code — it also holds how to load it, which DLLs it needs, and where to start.

## The book analogy

A PE file is like a book — the cover (header) describes the book, the table of contents (section table) says where the chapters are, and the chapters hold the actual content.

## Sections

| Section | What it holds |
|---|---|
| .text | The code that runs (machine instructions) |
| .data | Global variables that already have values |
| .rdata | Data that never changes — strings, the import table |
| .rsrc | Icons, images, dialog layouts |
| .reloc | The list of addresses to fix up if loaded at a different location |

## What import / export mean

|  | Meaning |
|---|---|
| Import | The list that says "I need CreateFileW from kernel32.dll" — Windows finds and connects them at load time |
| Export | A DLL announcing "these are the functions I have" |
| Entry point | Where code starts running — for an EXE, the path that leads to main |

## The MZ and PE signatures

At the start of the file are the two letters "MZ". After that comes the "PE" signature and the real header. Open an EXE in a hex editor and you will see MZ at the start.

## Good to know

- EXE and DLL share the same format — a DLL cannot run on its own; a program has to load it.
- 32-bit and 64-bit PE are different — a 64-bit program cannot load a 32-bit DLL.
- Looking at the import list lets you guess what a program can do — the start of reverse engineering.

## Related APIs

[LoadLibraryW](/gwapi/en/api/loadlibraryw/) · [GetProcAddress](/gwapi/en/api/getprocaddress/) · [GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) · [What is a DLL](/gwapi/en/guides/what-is-a-dll/)
