---
name: SERVICE_STATUS
header: winsvc.h
summary: >-
  A service's state (running/stopped, etc.) — filled by QueryServiceStatus.
related: [QueryServiceStatus, SetServiceStatus, ControlService]
last_updated: "2026-12-31"
---

A service's control handler also reports state to the SCM with this struct (SetServiceStatus). Use SERVICE_STATUS_PROCESS if you need the PID.

## Definition

```c
typedef struct _SERVICE_STATUS {
  DWORD dwServiceType;
  DWORD dwCurrentState;
  DWORD dwControlsAccepted;
  DWORD dwWin32ExitCode;
  DWORD dwServiceSpecificExitCode;
  DWORD dwCheckPoint;
  DWORD dwWaitHint;
} SERVICE_STATUS;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwServiceType` | DWORD | SERVICE_WIN32_OWN_PROCESS, etc. |
| `dwCurrentState` | DWORD | SERVICE_RUNNING (4) / SERVICE_STOPPED (1), etc. |
| `dwControlsAccepted` | DWORD | Bits like SERVICE_ACCEPT_STOP |
| `dwWin32ExitCode` | DWORD | Exit code when stopped — usually NO_ERROR |
| `dwCheckPoint / dwWaitHint` | DWORD | Progress counter / wait hint (ms) while pending |

## Pitfalls

- During SERVICE_START_PENDING, if dwWaitHint expires the SCM marks the service failed — keep bumping the check point.
- If dwWin32ExitCode is ERROR_SERVICE_SPECIFIC_ERROR, the real code is in dwServiceSpecificExitCode.
