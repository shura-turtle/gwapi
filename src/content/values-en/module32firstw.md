---
title: "Module32FirstW values"
api: "Module32FirstW"
slug_ref: "module32firstw"
---

All the values used on this page are collected here — no need to look anywhere else.

## Related — snapshot flags (CreateToolhelp32Snapshot)

| Name | Hex | Meaning |
|---|---|---|
| `TH32CS_SNAPPROCESS` | `0x00000002` | Process list |
| `TH32CS_SNAPMODULE` | `0x00000008` | Module list (64-bit) |
| `TH32CS_SNAPMODULE32` | `0x00000010` | Module list (32-bit) |
| `TH32CS_SNAPTHREAD` | `0x00000004` | Thread list |
| `TH32CS_SNAPHEAPLIST` | `0x00000001` | Heap list |
| `TH32CS_SNAPALL` | `0x0000001F` | Everything |
| `ERROR_NO_MORE_FILES` | `0x12 (18)` | GetLastError returns this when the list is exhausted |
