---
title: "NtCreateUserProcess values"
api: "NtCreateUserProcess"
slug_ref: "ntcreateuserprocess"
---

All the values used on this page are collected here — no need to look elsewhere.

## Main ProcessFlags / ThreadFlags

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_CREATE_FLAGS_BREAKAWAY` | `0x00000001` | Break away from the job |
| `PROCESS_CREATE_FLAGS_NO_DEBUG_INHERIT` | `0x00000002` | Do not inherit debugging |
| `PROCESS_CREATE_FLAGS_INHERIT_HANDLES` | `0x00000004` | Inherit handles |
| `PROCESS_CREATE_FLAGS_OVERRIDE_ADDRESS_SPACE` | `0x00000008` | Address space override |
| `PROCESS_CREATE_FLAGS_LARGE_PAGES` | `0x00000010` | Use large pages |
| `THREAD_CREATE_FLAGS_CREATE_SUSPENDED` | `0x00000001` | Thread starts suspended |
| `THREAD_CREATE_FLAGS_SKIP_THREAD_ATTACH` | `0x00000002` | Skip DLL attach |
| `THREAD_CREATE_FLAGS_HIDE_FROM_DEBUGGER` | `0x00000004` | Hide from the debugger |
