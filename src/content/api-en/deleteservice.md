---
name: DeleteService
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Marks a service for deletion from Windows. The way an installer
  removes a service it installed when uninstalling.
why_use: >-
  The API behind the <b>sc delete</b> command. Use it when you want to
  remove a service from the list completely.
related: [CreateServiceW, OpenServiceW, ControlService, CloseServiceHandle]
pitfalls:
  - "It does not disappear immediately — it is only marked for deletion. It truly disappears once the service has stopped and all its handles are closed. If a handle stays open, it remains in the list."
  - "Admin is required, and you must have requested DELETE access in OpenServiceW. If the service is running, it is good to stop it first with ControlService."
keywords: [service, delete service, sc delete, uninstall]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteService(
  SC_HANDLE hService
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hService | <span class="sal sal-in">[in]</span> | SC_HANDLE | The handle obtained from OpenServiceW (must include DELETE access) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Access required

| Name | Hex | Meaning |
|---|---|---|
| `DELETE` | `0x00010000` | DELETE access must have been requested in OpenServiceW |

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hService`** — a service handle. Where you get it: OpenServiceW. Access needed: only within the SERVICE_* access requested.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `SC_HANDLE` | The handle of a service or of the Service Control Manager. To close it, use CloseServiceHandle (not CloseHandle) |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE` (marked for deletion), on failure `FALSE`. If it is already marked for deletion, `ERROR_SERVICE_MARKED_FOR_DELETE` (1072); if you are not an admin, `ERROR_ACCESS_DENIED` (5).

## Example

```c
SC_HANDLE hSvc = OpenServiceW(hScm, L"MySvc", DELETE);
if (hSvc && !DeleteService(hSvc))
    printf("fail: %lu\n", GetLastError());
CloseServiceHandle(hSvc);   /* it only truly disappears once the handle is closed */
```


## Malicious usage

**Attacker view** — Related to Defense Evasion / Indicator Removal (T1070). In principle, an attacker deletes a service they created with this API once the job is done, erasing the evidence — but the malware may still keep running in memory. It is also sometimes used when trying to stop/delete security services (antivirus/EDR) (T1562.001 Impair Defenses).

**Defender view** — Watch for a System 7045 (install) followed shortly by the service disappearing, and Sysmon 12 (Registry key delete) deleting a key under Services. When a security service stops, 7036/7034 events tend to appear.

Defense — Enable tamper protection on your EDR/antivirus, alert on service deletions/stops, and restrict admin accounts.
