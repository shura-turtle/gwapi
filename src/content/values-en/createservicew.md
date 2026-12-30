---
title: "CreateServiceW values"
api: "CreateServiceW"
slug_ref: "createservicew"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwDesiredAccess — all SERVICE_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_QUERY_CONFIG` | `0x0001` | Permission to query the service config |
| `SERVICE_CHANGE_CONFIG` | `0x0002` | Permission to change the config |
| `SERVICE_QUERY_STATUS` | `0x0004` | Permission to query the status |
| `SERVICE_ENUMERATE_DEPENDENTS` | `0x0008` | Permission to list dependent services |
| `SERVICE_START` | `0x0010` | Permission to start the service |
| `SERVICE_STOP` | `0x0020` | Permission to stop the service |
| `SERVICE_PAUSE_CONTINUE` | `0x0040` | Permission to pause/resume |
| `SERVICE_INTERROGATE` | `0x0080` | Permission to force a status report |
| `SERVICE_USER_DEFINED_CONTROL` | `0x0100` | Permission to send your own control codes |
| `SERVICE_ALL_ACCESS` | `0xF01FF` | All permissions |
| `DELETE` | `0x00010000` | Permission to delete the service |
| `READ_CONTROL` | `0x00020000` | Permission to read the security descriptor |
| `WRITE_DAC` | `0x00040000` | Permission to change the access list |
| `WRITE_OWNER` | `0x00080000` | Permission to change the owner |

## dwServiceType — all SERVICE_* types

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_KERNEL_DRIVER` | `0x00000001` | Kernel driver |
| `SERVICE_FILE_SYSTEM_DRIVER` | `0x00000002` | File system driver |
| `SERVICE_ADAPTER` | `0x00000004` | Adapter (legacy) |
| `SERVICE_RECOGNIZER_DRIVER` | `0x00000008` | Recognizer driver |
| `SERVICE_DRIVER` | `0x0000000B` | All driver types combined |
| `SERVICE_WIN32_OWN_PROCESS` | `0x00000010` | Service running in its own process (most common) |
| `SERVICE_WIN32_SHARE_PROCESS` | `0x00000020` | Many services share one process (like svchost) |
| `SERVICE_WIN32` | `0x00000030` | Both Win32 service types combined |
| `SERVICE_USER_SERVICE` | `0x00000040` | User service |
| `SERVICE_USERSERVICE_INSTANCE` | `0x00000080` | User service instance |
| `SERVICE_INTERACTIVE_PROCESS` | `0x00000100` | May interact with the desktop (legacy because of session 0 isolation) |
| `SERVICE_PKG_SERVICE` | `0x00000400` | Package service |

## dwStartType — all start types

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_BOOT_START` | `0x0 (0)` | Started by the boot loader (drivers only) |
| `SERVICE_SYSTEM_START` | `0x1 (1)` | Started during kernel startup (drivers only) |
| `SERVICE_AUTO_START` | `0x2 (2)` | Starts automatically every time the machine boots |
| `SERVICE_DEMAND_START` | `0x3 (3)` | Started on demand / manually (manual) |
| `SERVICE_DISABLED` | `0x4 (4)` | Disabled — cannot be started |

Delayed auto-start is not a start type — it is set separately with ChangeServiceConfig2W's `SERVICE_CONFIG_DELAYED_AUTO_START_INFO` (3).

## dwErrorControl — what happens if it fails to start

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_ERROR_IGNORE` | `0x0 (0)` | If it fails to start, ignore it and continue |
| `SERVICE_ERROR_NORMAL` | `0x1 (1)` | If it fails to start, log it and continue (the usual case) |
| `SERVICE_ERROR_SEVERE` | `0x2 (2)` | If it fails to start, restart with the last known good config |
| `SERVICE_ERROR_CRITICAL` | `0x3 (3)` | If it fails to start, stop the machine (bugcheck) |
