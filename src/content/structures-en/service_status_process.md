---
name: SERVICE_STATUS_PROCESS
header: winsvc.h
summary: >-
  SERVICE_STATUS plus PID and flags — filled by QueryServiceStatusEx.
related: [QueryServiceStatusEx, EnumServicesStatusExW]
last_updated: "2026-12-31"
---

Use this to learn which process a service runs as — EnumServicesStatusExW returns it too.

## Definition

```c
typedef struct _SERVICE_STATUS_PROCESS {
  DWORD dwServiceType;
  DWORD dwCurrentState;
  DWORD dwControlsAccepted;
  DWORD dwWin32ExitCode;
  DWORD dwServiceSpecificExitCode;
  DWORD dwCheckPoint;
  DWORD dwWaitHint;
  DWORD dwProcessId;
  DWORD dwServiceFlags;
} SERVICE_STATUS_PROCESS;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwCurrentState` | DWORD | SERVICE_RUNNING, etc. |
| `dwProcessId` | DWORD | PID of the service process — 0 when stopped |
| `dwServiceFlags` | DWORD | SERVICE_RUNS_IN_SYSTEM_PROCESS, etc. |

## Pitfalls

- Call QueryServiceStatusEx with SC_STATUS_PROCESS_INFO as the info level.
- Shared-process services share one PID across many services (svchost).
