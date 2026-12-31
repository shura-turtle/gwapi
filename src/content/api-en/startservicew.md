---
name: StartServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Starts a stopped service. The SCM launches the service program
  and your program continues without waiting.
why_use: >-
  The API behind the <b>net start</b> / <b>sc start</b> commands.
  Used when you want to start a service from inside a program.
related: [OpenServiceW, ControlService, QueryServiceStatusEx]
pitfalls:
  - "This API is asynchronous — TRUE returning does not mean the service is running. You must poll with QueryServiceStatusEx until it reaches SERVICE_RUNNING."
  - "Starting most services requires admin. SERVICE_START access must have been requested in OpenServiceW."
keywords: [service, start service, StartServiceA, start a service, net start]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StartServiceW(
  SC_HANDLE hService,
  DWORD     dwNumServiceArgs,
  LPCWSTR  *lpServiceArgVectors
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | Handle from OpenServiceW / CreateServiceW (must include SERVICE_START) |
| dwNumServiceArgs | <span class="sal sal-in">[in]</span> | DWORD | Number of arguments to pass to ServiceMain |
| lpServiceArgVectors | <span class="sal sal-in">[in]</span> | LPCWSTR* | Array of those arguments — `NULL` with count 0 if none |

## Values

**[Access needed to start a service, dwStartType Values →](/gwapi/en/api/startservicew/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hService`** — handle of the service. Where it comes from: CreateServiceW. Required rights: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | Handle of a service or the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success `TRUE` (only meaning the start was requested, not that it is running); on failure `FALSE`. If already running, `ERROR_SERVICE_ALREADY_RUNNING` (1056); if disabled, `ERROR_SERVICE_DISABLED` (1058).

## Example

```c
if (!StartServiceW(hSvc, 0, NULL)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* do not assume it is done — poll with QueryServiceStatusEx
   until SERVICE_RUNNING */
```


## Malicious usage

**Attacker view** — Used in Service Persistence (T1543.003) and Lateral Movement. In principle, if an attacker immediately starts a service they created (or whose binary they replaced) with this API, the malware runs at SYSTEM level right away — no need to wait for a restart. Starting a service on a remote machine is a standard lateral movement method (PsExec style, T1021.002).

**Defender view** — Watch System 7045 (Service Installed) followed by 7036 (Service entered running state), appearing together with Security 4624 Type 3 (network logon). An unknown binary running with services.exe as parent in Sysmon 1 is also suspicious.

Defense — monitor service starts, restrict admin accounts, and block unneeded remote service management rights with the firewall.
