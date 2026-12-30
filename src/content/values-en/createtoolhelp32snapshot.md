---
title: "CreateToolhelp32Snapshot values"
api: "CreateToolhelp32Snapshot"
slug_ref: "createtoolhelp32snapshot"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — all TH32CS_* flags

| Name | Hex | Meaning |
|---|---|---|
| `TH32CS_INHERIT` | `0x80000000` | Let child processes inherit the handle |
| `TH32CS_SNAPHEAPLIST` | `0x00000001` | Heap list |
| `TH32CS_SNAPPROCESS` | `0x00000002` | Process list |
| `TH32CS_SNAPTHREAD` | `0x00000004` | Thread list |
| `TH32CS_SNAPMODULE` | `0x00000008` | Module (DLL) list — 64-bit |
| `TH32CS_SNAPMODULE32` | `0x00000010` | 32-bit module list |
| `TH32CS_SNAPALL` | `0x0000001F` | All of the above combined |

For a module list, `TH32CS_SNAPMODULE | TH32CS_SNAPMODULE32` = `0x18` is commonly used together.
