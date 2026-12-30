---
title: "Module32NextW values"
api: "Module32NextW"
slug_ref: "module32nextw"
---

All the values used on this page are collected here — no need to look elsewhere.

## Related — snapshot flags (CreateToolhelp32Snapshot)

| Name | Hex | Meaning |
|---|---|---|
| `TH32CS_SNAPPROCESS` | `0x00000002` | List of processes |
| `TH32CS_SNAPMODULE` | `0x00000008` | List of modules (64-bit) |
| `TH32CS_SNAPMODULE32` | `0x00000010` | List of modules (32-bit) |
| `TH32CS_SNAPTHREAD` | `0x00000004` | List of threads |
| `TH32CS_SNAPHEAPLIST` | `0x00000001` | List of heaps |
| `TH32CS_SNAPALL` | `0x0000001F` | All |
| `ERROR_NO_MORE_FILES` | `0x12 (18)` | GetLastError returns this when the list is exhausted |
