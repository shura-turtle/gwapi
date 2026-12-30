---
title: "OpenServiceW values"
api: "OpenServiceW"
slug_ref: "openservicew"
---

All the values used on this page are collected here — no need to look anywhere else.

## dwDesiredAccess — all SERVICE_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_QUERY_CONFIG` | `0x0001` | Permission to query the service config |
| `SERVICE_CHANGE_CONFIG` | `0x0002` | Permission to change the config |
| `SERVICE_QUERY_STATUS` | `0x0004` | Permission to query the state |
| `SERVICE_ENUMERATE_DEPENDENTS` | `0x0008` | Permission to view the list of dependent services |
| `SERVICE_START` | `0x0010` | Permission to start the service |
| `SERVICE_STOP` | `0x0020` | Permission to stop the service |
| `SERVICE_PAUSE_CONTINUE` | `0x0040` | Permission to pause/resume |
| `SERVICE_INTERROGATE` | `0x0080` | Permission to force a state query |
| `SERVICE_USER_DEFINED_CONTROL` | `0x0100` | Permission to send your own control codes |
| `SERVICE_ALL_ACCESS` | `0xF01FF` | All permissions |
| `DELETE` | `0x00010000` | Permission to delete the service |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor |
| `WRITE_DAC` | `0x00040000` | Permission to change the access list |
| `WRITE_OWNER` | `0x00080000` | Permission to change the owner |
