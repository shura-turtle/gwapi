---
name: CreateServiceW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Registers a new service with Windows. To make your program run
  automatically on every boot, install it as a service this way.
why_use: >-
  Installers use this when installing their program as a service. It is
  also the API behind the <b>sc create</b> command.
related: [OpenSCManagerW, StartServiceW, DeleteService, ChangeServiceConfigW, StartServiceCtrlDispatcherW]
pitfalls:
  - "You must be running as admin. SC_MANAGER_CREATE_SERVICE must also have been requested in OpenSCManagerW."
  - "If lpBinaryPathName contains spaces, wrap the path in quotes — otherwise Windows misreads the path and it can become a security problem."
  - "Registering alone does not start the service. Call StartServiceW separately to start it."
keywords: [service, create service, CreateServiceA, install service, sc create]
last_updated: "2026-12-30"
---

## Prototype

```c
SC_HANDLE CreateServiceW(
  SC_HANDLE hSCManager,
  LPCWSTR   lpServiceName,
  LPCWSTR   lpDisplayName,
  DWORD     dwDesiredAccess,
  DWORD     dwServiceType,
  DWORD     dwStartType,
  DWORD     dwErrorControl,
  LPCWSTR   lpBinaryPathName,
  LPCWSTR   lpLoadOrderGroup,
  LPDWORD   lpdwTagId,
  LPCWSTR   lpDependencies,
  LPCWSTR   lpServiceStartName,
  LPCWSTR   lpPassword
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSCManager | <span class="sal sal-in">[in]</span> | SC_HANDLE | Handle from OpenSCManagerW (must include SC_MANAGER_CREATE_SERVICE) |
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Service name — no spaces; it is opened by this name from now on |
| lpDisplayName | <span class="sal sal-in">[in]</span> | LPCWSTR | The name shown in Services.msc |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Access for the returned handle — for example `SERVICE_ALL_ACCESS` |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | Normally `SERVICE_WIN32_OWN_PROCESS` (runs in its own process) |
| dwStartType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_AUTO_START` = automatically on every boot, `SERVICE_DEMAND_START` = only when needed, `SERVICE_DISABLED` = disabled |
| dwErrorControl | <span class="sal sal-in">[in]</span> | DWORD | What to do if it cannot start — normally `SERVICE_ERROR_NORMAL` |
| lpBinaryPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the service exe — wrap in `"..."` if it contains spaces |
| lpLoadOrderGroup | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL` |
| lpdwTagId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Normally `NULL` |
| lpDependencies | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Services that must start first — each name separated by a null, ending with two nulls. `NULL` if none |
| lpServiceStartName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Which account to run as — `NULL` means LocalSystem |
| lpPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | That account's password — `NULL` for LocalSystem |

## Values

**[dwDesiredAccess (SERVICE_*), dwServiceType (SERVICE_*), dwStartType, dwErrorControl values →](/gwapi/en/api/createservicew/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hSCManager`** — a handle to a service. Obtained from: OpenSCManagerW. Access needed: only within the SERVICE_* access requested.
- **`dwDesiredAccess`** — a handle to a service. Obtained from: OpenServiceW / OpenSCManagerW. Access needed: must include `SERVICE_ALL_ACCESS`.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | Handle to a service or to the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — for the API to write the answer number there |
| **Access rights** | The permissions requested when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

The service's SC_HANDLE on success, `NULL` on failure. `ERROR_SERVICE_EXISTS` (1073) if the name already exists, `ERROR_ACCESS_DENIED` (5) if not admin.

## Example

```c
SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CREATE_SERVICE);
SC_HANDLE hSvc = CreateServiceW(hScm, L"MySvc", L"My Service",
    SERVICE_ALL_ACCESS, SERVICE_WIN32_OWN_PROCESS,
    SERVICE_AUTO_START, SERVICE_ERROR_NORMAL,
    L"\"C:\\My App\\mysvc.exe\"", NULL, NULL, NULL, NULL, NULL);
if (!hSvc) { printf("fail: %lu\n", GetLastError()); return 1; }
CloseServiceHandle(hSvc);
CloseServiceHandle(hScm);
```

## Malicious usage

**Attacker view** — The main API for Windows Service Persistence (T1543.003). Conceptually, once an attacker gains admin, they can create a new service with this API and make their malware auto-run at SYSTEM level on every boot — it comes back after a restart. The service binary is often disguised with a legitimate name (T1036).

**Defender view** — System Event ID 7045 (Service Installed) and Security 4697 (Service Installed) are the main signals — check the service name, binary path, and start type. New entries under the Services key also show in Sysmon Event ID 12/13 (Registry).

Defense — restrict admin accounts, alert on 7045/4697 events in your SIEM, and fix unquoted service path weaknesses (a space in the service binary path with no quotes, T1574.009).
