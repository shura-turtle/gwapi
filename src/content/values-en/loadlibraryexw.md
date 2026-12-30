---
title: "LoadLibraryExW values"
api: "LoadLibraryExW"
slug_ref: "loadlibraryexw"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwFlags — all LOAD_LIBRARY_* / LOAD_* flags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | No flags — same as LoadLibraryW |
| `DONT_RESOLVE_DLL_REFERENCES` | `0x00000001` | Only map the DLL; do not load its dependent DLLs, do not call DllMain |
| `LOAD_LIBRARY_AS_DATAFILE` | `0x00000002` | Map as data without executing it (to read resources) |
| `LOAD_WITH_ALTERED_SEARCH_PATH` | `0x00000008` | Start searching from the folder containing the DLL (legacy method) |
| `LOAD_IGNORE_CODE_AUTHZ_LEVEL` | `0x00000010` | Bypass the code authorization level check |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` | `0x00000020` | Like AS_DATAFILE, but the resource section is prepared like a normal image |
| `LOAD_LIBRARY_AS_DATAFILE_EXCLUSIVE` | `0x00000040` | Open exclusively as a datafile |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` | `0x00000080` | Only allow loading DLLs signed by Microsoft |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | Search for its dependent DLLs in the folder of the DLL being loaded (full path required) |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | Search only in your own .exe folder |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | Search in folders added with AddDllDirectory |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | Search only in System32 — the safest for Windows DLLs |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | Search application dir + System32 + user dirs combined (PATH/current dir not included) |
| `LOAD_LIBRARY_SAFE_CURRENT_DIRS` | `0x00002000` | Search the current directory only after the safe locations |
| `LOAD_LIBRARY_SEARCH_SYSTEM32_NO_FORWARDER` | `0x00004000` | Search only in System32, do not follow forwarder DLLs (newer SDK) |

If you use any SEARCH flag, the current directory and PATH are no longer searched — this is the main way to prevent fake-DLL attacks (DLL hijacking).
