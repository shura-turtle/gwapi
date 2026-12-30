---
title: "SetDllDirectoryW values"
api: "SetDllDirectoryW"
slug_ref: "setdlldirectoryw"
---

All the values used on this page are collected here — no need to look elsewhere.

## DLL search location flags (used in LoadLibraryExW / SetDefaultDllDirectories)

| Name | Hex | Meaning |
|---|---|---|
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | Search in the folder containing the DLL (only if a full path is given) |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | The folder containing the program (.exe) |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | Folders added with AddDllDirectory |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | The System32 folder only |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | The default set = Application + System32 + User dirs |
| `ERROR_INVALID_PARAMETER` | `0x57 (87)` | The parameter is wrong |
| `ERROR_MOD_NOT_FOUND` | `0x7E (126)` | DLL not found |
