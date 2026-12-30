---
title: "ChangeServiceConfigW Values"
api: "ChangeServiceConfigW"
slug_ref: "changeserviceconfigw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwServiceType — all types

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_KERNEL_DRIVER` | `0x00000001` | Kernel driver |
| `SERVICE_FILE_SYSTEM_DRIVER` | `0x00000002` | File system driver |
| `SERVICE_ADAPTER` | `0x00000004` | Adapter (legacy) |
| `SERVICE_RECOGNIZER_DRIVER` | `0x00000008` | Recognizer driver |
| `SERVICE_DRIVER` | `0x0000000B` | All driver types combined |
| `SERVICE_WIN32_OWN_PROCESS` | `0x00000010` | Service that runs in its own process (the most commonly used) |
| `SERVICE_WIN32_SHARE_PROCESS` | `0x00000020` | Multiple services share one process (like svchost) |
| `SERVICE_WIN32` | `0x00000030` | Both Win32 service types combined |
| `SERVICE_USER_SERVICE` | `0x00000040` | User service |
| `SERVICE_USERSERVICE_INSTANCE` | `0x00000080` | User service instance |
| `SERVICE_INTERACTIVE_PROCESS` | `0x00000100` | Allowed to interact with the desktop (legacy due to session 0 isolation) |
| `SERVICE_PKG_SERVICE` | `0x00000400` | Package service |

## dwStartType — all start types

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_BOOT_START` | `0x0 (0)` | Started by the boot loader (drivers only) |
| `SERVICE_SYSTEM_START` | `0x1 (1)` | Started during kernel initialization (drivers only) |
| `SERVICE_AUTO_START` | `0x2 (2)` | Starts automatically every time the machine boots |
| `SERVICE_DEMAND_START` | `0x3 (3)` | Starts on demand / manually (manual) |
| `SERVICE_DISABLED` | `0x4 (4)` | Disabled — cannot be started |

## dwErrorControl — what to do if it fails to start

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_ERROR_IGNORE` | `0x0 (0)` | If it fails to start, ignore it and continue |
| `SERVICE_ERROR_NORMAL` | `0x1 (1)` | If it fails to start, log it and continue (normal) |
| `SERVICE_ERROR_SEVERE` | `0x2 (2)` | If it fails to start, restart with the last known good config |
| `SERVICE_ERROR_CRITICAL` | `0x3 (3)` | If it fails to start, stop the machine (bugcheck) |

## Value to pass to leave a setting unchanged

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_NO_CHANGE` | `0xFFFFFFFF` | Do not change this field |
