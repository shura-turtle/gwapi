---
title: "AddDllDirectory Values"
api: "AddDllDirectory"
slug_ref: "adddlldirectory"
---

All the values used on this page are collected here — no need to look elsewhere.

## DLL search location flags (used with LoadLibraryExW / SetDefaultDllDirectories)

| Name | Hex | Meaning |
|---|---|---|
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | Search the folder containing the DLL (only when a full path is given) |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | The folder containing the program (.exe) |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | Folders added with AddDllDirectory |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | The System32 folder only |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | The default set = Application + System32 + User dirs |
| `ERROR_INVALID_PARAMETER` | `0x57 (87)` | Invalid parameter |
| `ERROR_MOD_NOT_FOUND` | `0x7E (126)` | DLL not found |

## Related functions

| Function | What it does |
|---|---|
| `RemoveDllDirectory(cookie)` | Remove a folder that was added |
| `SetDefaultDllDirectories(flags)` | Set the default search locations for the whole process |
