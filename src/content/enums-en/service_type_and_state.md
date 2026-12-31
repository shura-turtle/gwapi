---
name: Service Type / State / Start
header: winsvc.h
summary: >-
  Service type, state, start type, and controls-accepted values in one place.
related: [CreateServiceW, QueryServiceStatusEx, EnumServicesStatusExW, OpenSCManagerW]
last_updated: "2026-12-31"
---

These values appear in SERVICE_STATUS / QUERY_SERVICE_CONFIGW fields. Type and controls are bit flags you combine; state and start type are single choices.

## Service type (dwServiceType)

| Value | Name | Meaning |
|---|---|---|
| `0x00000001` | `SERVICE_KERNEL_DRIVER` | Kernel driver |
| `0x00000002` | `SERVICE_FILE_SYSTEM_DRIVER` | File system driver |
| `0x00000010` | `SERVICE_WIN32_OWN_PROCESS` | Service in its own process |
| `0x00000020` | `SERVICE_WIN32_SHARE_PROCESS` | Service sharing a process (svchost) |
| `0x00000040` | `SERVICE_USER_SERVICE` | User service |
| `0x00000050` | `SERVICE_USER_OWN_PROCESS` | User own process |
| `0x00000060` | `SERVICE_USER_SHARE_PROCESS` | User share process |
| `0x00000100` | `SERVICE_INTERACTIVE_PROCESS` | Can interact with desktop (legacy) |
| `0x00000200` | `SERVICE_PACKAGE_SERVICE` | Package service |

## State (dwCurrentState)

| Value | Name | Meaning |
|---|---|---|
| `1` | `SERVICE_STOPPED` | Stopped |
| `2` | `SERVICE_START_PENDING` | Starting |
| `3` | `SERVICE_STOP_PENDING` | Stopping |
| `4` | `SERVICE_RUNNING` | Running |
| `5` | `SERVICE_CONTINUE_PENDING` | Continue pending |
| `6` | `SERVICE_PAUSE_PENDING` | Pause pending |
| `7` | `SERVICE_PAUSED` | Paused |

## Start type (dwStartType)

| Value | Name | Meaning |
|---|---|---|
| `0` | `SERVICE_BOOT_START` | Loaded at boot (drivers only) |
| `1` | `SERVICE_SYSTEM_START` | Loaded after kernel init (drivers) |
| `2` | `SERVICE_AUTO_START` | Starts automatically at boot |
| `3` | `SERVICE_DEMAND_START` | Manual start on demand |
| `4` | `SERVICE_DISABLED` | Disabled — cannot start |

## Controls accepted (dwControlsAccepted)

| Value | Name | Meaning |
|---|---|---|
| `0x00000001` | `SERVICE_ACCEPT_STOP` | Accepts stop |
| `0x00000002` | `SERVICE_ACCEPT_PAUSE_CONTINUE` | Accepts pause/continue |
| `0x00000004` | `SERVICE_ACCEPT_SHUTDOWN` | Accepts shutdown notice |
| `0x00000008` | `SERVICE_ACCEPT_PARAMCHANGE` | Accepts param change |
| `0x00000010` | `SERVICE_ACCEPT_NETBINDCHANGE` | Accepts net bind change |
| `0x00000020` | `SERVICE_ACCEPT_HARDWAREPROFILECHANGE` | Accepts hardware profile change |
| `0x00000040` | `SERVICE_ACCEPT_POWEREVENT` | Accepts power events |
| `0x00000080` | `SERVICE_ACCEPT_SESSIONCHANGE` | Accepts session change (logon/logoff) |
| `0x00000100` | `SERVICE_ACCEPT_PRESHUTDOWN` | Accepts pre-shutdown |
| `0x00000200` | `SERVICE_ACCEPT_TIMECHANGE` | Accepts time change |
| `0x00000400` | `SERVICE_ACCEPT_TRIGGEREVENT` | Accepts trigger events |

## Pitfalls

- SERVICE_AUTO_START with a LocalSystem account is a classic persistence pattern — worth watching defensively.
- In EnumServicesStatusExW, SERVICE_WIN32 is the combined OWN+SHARE mask.
