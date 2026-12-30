---
title: "LdrLoadDll values"
api: "LdrLoadDll"
slug_ref: "ldrloaddll"
---

All the values used on this page are collected here — no need to look anywhere else.

## Flags — LOAD_LIBRARY_* flags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | No flags |
| `DONT_RESOLVE_DLL_REFERENCES` | `0x00000001` | Do not load dependent DLLs |
| `LOAD_LIBRARY_AS_DATAFILE` | `0x00000002` | Map as data |
| `LOAD_WITH_ALTERED_SEARCH_PATH` | `0x00000008` | Start searching from the DLL folder |
| `LOAD_IGNORE_CODE_AUTHZ_LEVEL` | `0x00000010` | Bypass code authz |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` | `0x00000020` | Image resource |
| `LOAD_LIBRARY_AS_DATAFILE_EXCLUSIVE` | `0x00000040` | Datafile exclusive |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` | `0x00000080` | Signed targets only |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | Search in the DLL folder |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | Search in the exe folder |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | Search in user dirs |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | Search in System32 only |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | Search the default dirs |
| `LOAD_LIBRARY_SAFE_CURRENT_DIRS` | `0x00002000` | Search the current dir safely |
