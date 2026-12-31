---
name: SetServiceStatus
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Reports your service's status to the SCM — preparing to start,
  running, stopping, and so on.
why_use: >-
  The SCM judges whether the service is healthy purely from these reports.
  If you go a long time without reporting, the SCM thinks the service has died.
related: [RegisterServiceCtrlHandlerExW, StartServiceCtrlDispatcherW, QueryServiceStatusEx]
pitfalls:
  - "In the SERVICE_START_PENDING / SERVICE_STOP_PENDING states, report repeatedly with dwCheckPoint increasing each time; dwWaitHint is the estimated time until the next report (milliseconds). If the WaitHint passes, the SCM thinks the service is hung."
  - "When you reach SERVICE_RUNNING, dwCheckPoint and dwWaitHint must be 0. When stopped, put the reason in dwWin32ExitCode — NO_ERROR for a normal stop."
keywords: [service, set status, status report, report status, write a service]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetServiceStatus(
  SERVICE_STATUS_HANDLE hServiceStatus,
  LPSERVICE_STATUS      lpServiceStatus
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServiceStatus | <span class="sal sal-in">[in]</span> | SERVICE_STATUS_HANDLE | Handle obtained from RegisterServiceCtrlHandlerExW |
| lpServiceStatus | <span class="sal sal-in">[in]</span> | LPSERVICE_STATUS | Status information — fill in the fields below |

Important fields of `SERVICE_STATUS`:

| Field | Meaning |
|---|---|
| dwServiceType | Normally `SERVICE_WIN32_OWN_PROCESS` |
| dwCurrentState | `SERVICE_START_PENDING`, `SERVICE_RUNNING`, `SERVICE_STOP_PENDING`, `SERVICE_STOPPED`, etc. |
| dwControlsAccepted | Which commands are accepted — e.g. `SERVICE_ACCEPT_STOP` |
| dwWin32ExitCode | Reason for stopping — normally `NO_ERROR`; for your own error code, set `ERROR_SERVICE_SPECIFIC_ERROR` and put it in dwServiceSpecificExitCode |
| dwCheckPoint | A counter that increases in pending states — shows progress |
| dwWaitHint | Estimated time for the next step (milliseconds) |

## Values

**[SERVICE_STATUS.dwCurrentState, dwControlsAccepted, dwServiceType Values →](/gwapi/en/api/setservicestatus/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hServiceStatus`** — handle of the service. Where it comes from: OpenServiceW / OpenSCManagerW. Required rights: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`; on failure `FALSE`. A wrong handle gives `ERROR_INVALID_HANDLE` (6).

## Example

```c
SERVICE_STATUS st = {0};
st.dwServiceType = SERVICE_WIN32_OWN_PROCESS;
st.dwCurrentState = SERVICE_RUNNING;
st.dwControlsAccepted = SERVICE_ACCEPT_STOP;
st.dwWin32ExitCode = NO_ERROR;
SetServiceStatus(hStatus, &st);
```
