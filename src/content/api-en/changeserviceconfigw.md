---
name: ChangeServiceConfigW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Changes an existing service's settings — whether it starts automatically
  at boot, which exe it runs, which account it runs as, and so on.
why_use: >-
  The API behind the <b>sc config</b> command. Used to change a service from
  auto-start to manual, or to disable it.
related: [CreateServiceW, OpenServiceW, DeleteService]
pitfalls:
  - "For DWORD fields you don't want to change, pass SERVICE_NO_CHANGE; for strings, NULL. To clear a string to empty, pass L\"\" with no characters — that is not the same as NULL."
  - "Admin is required, and OpenServiceW must have requested SERVICE_CHANGE_CONFIG access."
keywords: [service, change config, ChangeServiceConfigA, change service setting, sc config, auto start]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ChangeServiceConfigW(
  SC_HANDLE hService,
  DWORD     dwServiceType,
  DWORD     dwStartType,
  DWORD     dwErrorControl,
  LPCWSTR   lpBinaryPathName,
  LPCWSTR   lpLoadOrderGroup,
  LPDWORD   lpdwTagId,
  LPCWSTR   lpDependencies,
  LPCWSTR   lpServiceStartName,
  LPCWSTR   lpPassword,
  LPCWSTR   lpDisplayName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | Handle from OpenServiceW (must include SERVICE_CHANGE_CONFIG) |
| dwServiceType | <span class="sal sal-in">[in]</span> | DWORD | Service type — `SERVICE_NO_CHANGE` to leave unchanged |
| dwStartType | <span class="sal sal-in">[in]</span> | DWORD | `SERVICE_AUTO_START`, `SERVICE_DEMAND_START`, `SERVICE_DISABLED` — `SERVICE_NO_CHANGE` to leave unchanged |
| dwErrorControl | <span class="sal sal-in">[in]</span> | DWORD | Error control — `SERVICE_NO_CHANGE` to leave unchanged |
| lpBinaryPathName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | New exe path — `NULL` to leave unchanged |
| lpLoadOrderGroup | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Group — `NULL` to leave unchanged |
| lpdwTagId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Normally `NULL` |
| lpDependencies | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Services it depends on — `NULL` to leave unchanged, `L""` to clear |
| lpServiceStartName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Account to run as — `NULL` to leave unchanged |
| lpPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Account password — `NULL` to leave unchanged |
| lpDisplayName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | New display name — `NULL` to leave unchanged |

## Values

**[dwServiceType, dwStartType, dwErrorControl, values to pass to leave unchanged Values →](/gwapi/en/api/changeserviceconfigw/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hService`** — handle of a service. Obtained from: OpenServiceW. Required access: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `SC_HANDLE` | Handle of a service or the Service Control Manager. Close it with CloseServiceHandle (not CloseHandle) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPDWORD` | Address of a DWORD variable — so the API can write the result number there |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

`TRUE` on success, `FALSE` on failure. `ERROR_ACCESS_DENIED` (5) if not admin, `ERROR_SERVICE_MARKED_FOR_DELETE` (1072) for a service marked for deletion.

## Example

```c
/* change MySvc to manual start */
if (!ChangeServiceConfigW(hSvc, SERVICE_NO_CHANGE,
        SERVICE_DEMAND_START, SERVICE_NO_CHANGE,
        NULL, NULL, NULL, NULL, NULL, NULL, NULL))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — The key API of the Service Binary Modification technique (T1543.003 Windows Service, related to T1574.011). In principle, instead of creating a new service, an attacker redirects an existing legitimate service's binary path (binPath) to their malware, so every time that service starts the malware runs at SYSTEM level — and since the service name is legitimate, it is better hidden. Changing the start type to auto for persistence is also common.

**Defender view** — System 7045 only appears for new services, so catch binPath changes via Sysmon Event ID 13 (Registry Value Set) on `Services\<name>\ImagePath` changing. With Security 4657 (Registry Value Modified) auditing enabled, it is visible there too.

Defense — tighten service registry permissions so only admins can write, alert on every ImagePath change, and keep a baseline of the normal service list to compare against.
