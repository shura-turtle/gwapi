---
title: "QueryServiceStatusEx values"
api: "QueryServiceStatusEx"
slug_ref: "queryservicestatusex"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwCurrentState — all SERVICE_* states

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_STOPPED` | `0x1 (1)` | Stopped |
| `SERVICE_START_PENDING` | `0x2 (2)` | Starting |
| `SERVICE_STOP_PENDING` | `0x3 (3)` | Stopping |
| `SERVICE_RUNNING` | `0x4 (4)` | Running |
| `SERVICE_CONTINUE_PENDING` | `0x5 (5)` | Resuming |
| `SERVICE_PAUSE_PENDING` | `0x6 (6)` | Pausing |
| `SERVICE_PAUSED` | `0x7 (7)` | Paused |

## dwControlsAccepted — SERVICE_ACCEPT_* flags

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_ACCEPT_STOP` | `0x0001` | Accepts the STOP control |
| `SERVICE_ACCEPT_PAUSE_CONTINUE` | `0x0002` | Accepts PAUSE/CONTINUE |
| `SERVICE_ACCEPT_SHUTDOWN` | `0x0004` | Accepts the SHUTDOWN notification |
| `SERVICE_ACCEPT_PARAMCHANGE` | `0x0008` | Accepts PARAMCHANGE |
| `SERVICE_ACCEPT_NETBINDCHANGE` | `0x0010` | Accepts network binding changes |
| `SERVICE_ACCEPT_HARDWAREPROFILECHANGE` | `0x0020` | Accepts hardware profile changes |
| `SERVICE_ACCEPT_POWEREVENT` | `0x0040` | Accepts power events |
| `SERVICE_ACCEPT_SESSIONCHANGE` | `0x0080` | Accepts session changes |
| `SERVICE_ACCEPT_PRESHUTDOWN` | `0x0100` | Accepts PRESHUTDOWN |
| `SERVICE_ACCEPT_TIMECHANGE` | `0x0200` | Accepts time changes |
| `SERVICE_ACCEPT_TRIGGEREVENT` | `0x0400` | Accepts trigger events |
| `SERVICE_ACCEPT_USER_LOGOFF` | `0x0800` | Accepts user logoff |

## dwServiceType — SERVICE_* types

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_KERNEL_DRIVER` | `0x00000001` | Kernel driver |
| `SERVICE_FILE_SYSTEM_DRIVER` | `0x00000002` | File system driver |
| `SERVICE_ADAPTER` | `0x00000004` | Adapter (legacy) |
| `SERVICE_RECOGNIZER_DRIVER` | `0x00000008` | Recognizer driver |
| `SERVICE_DRIVER` | `0x0000000B` | All driver types combined |
| `SERVICE_WIN32_OWN_PROCESS` | `0x00000010` | Service that runs in its own process (the most common) |
| `SERVICE_WIN32_SHARE_PROCESS` | `0x00000020` | Many services share one process (like svchost) |
| `SERVICE_WIN32` | `0x00000030` | Both Win32 service types combined |
| `SERVICE_USER_SERVICE` | `0x00000040` | User service |
| `SERVICE_USERSERVICE_INSTANCE` | `0x00000080` | User service instance |
| `SERVICE_INTERACTIVE_PROCESS` | `0x00000100` | Allowed to interact with the desktop (legacy, due to session 0 isolation) |
| `SERVICE_PKG_SERVICE` | `0x00000400` | Package service |
