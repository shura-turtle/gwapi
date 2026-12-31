---
name: AdjustTokenPrivileges
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Enables or disables privileges already present in a token. A privilege is
  a special right such as "open even SYSTEM processes" (SeDebugPrivilege).
  Admin tokens include them but they are normally disabled — to use one, you
  first enable it with this API.
why_use: >-
  Enabling SeDebugPrivilege to open other processes, SeShutdownPrivilege to
  shut down the machine, SeTakeOwnershipPrivilege to take ownership of a
  file — they all start here.
related: [OpenProcessToken, LookupPrivilegeValueW, GetTokenInformation]
pitfalls:
  - "You cannot enable a privilege that is not in the token. This API does not add new ones — it only enables/disables existing ones. If you are not an admin, SeDebugPrivilege is not in your token at all."
  - "A TRUE return value does not always mean success. If the privilege is missing it returns TRUE but GetLastError() is ERROR_NOT_ALL_ASSIGNED (1300) — check both."
keywords: [privilege, SeDebugPrivilege, enable privilege, ERROR_NOT_ALL_ASSIGNED, AdjustTokenPrivileges]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AdjustTokenPrivileges(
  HANDLE            TokenHandle,
  BOOL              DisableAllPrivileges,
  PTOKEN_PRIVILEGES NewState,
  DWORD             BufferLength,
  PTOKEN_PRIVILEGES PreviousState,
  PDWORD            ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of a token opened with `TOKEN_ADJUST_PRIVILEGES` access |
| DisableAllPrivileges | <span class="sal sal-in">[in]</span> | BOOL | If `TRUE`, all privileges are disabled and `NewState` is ignored. Normally `FALSE` |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_PRIVILEGES | List of which privileges to enable (`SE_PRIVILEGE_ENABLED`) / disable (0). Look up the LUID first with `LookupPrivilegeValueW` |
| BufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of the `PreviousState` buffer. 0 if not needed |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_PRIVILEGES | Buffer if you want to save the previous state, otherwise `NULL` |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PDWORD | Size written to `PreviousState`. `NULL` if not needed |

## Values

**[Attributes in TOKEN_PRIVILEGES, privilege names, access needed when opening TokenHandle Values →](/gwapi/en/api/adjusttokenprivileges/values/)**

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`TokenHandle`** — handle of the token. Obtained from: OpenProcessToken / LogonUserW. Required access: must include `TOKEN_ADJUST_PRIVILEGES`.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `PDWORD` | Address of a DWORD variable — so the API can write the result number there |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if too small, data is truncated/overflows |
| **Token** | A bundle of a user's identity + rights. It decides who you are running as |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

`FALSE` on failure. But there is a trap — if the requested privilege is not in the token, it returns `TRUE` while `GetLastError()` is `ERROR_NOT_ALL_ASSIGNED` (1300). So even after getting `TRUE`, also check that `GetLastError() == ERROR_SUCCESS` to be sure.

## Example

```c
/* Full chain to enable SeDebugPrivilege */
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_ADJUST_PRIVILEGES | TOKEN_QUERY, &hToken);

TOKEN_PRIVILEGES tp;
tp.PrivilegeCount = 1;
LookupPrivilegeValueW(NULL, SE_DEBUG_NAME, &tp.Privileges[0].Luid);
tp.Privileges[0].Attributes = SE_PRIVILEGE_ENABLED;

AdjustTokenPrivileges(hToken, FALSE, &tp, 0, NULL, NULL);
if (GetLastError() != ERROR_SUCCESS)
    printf("no privilege (are you admin?): %lu\n", GetLastError());
CloseHandle(hToken);
```

## Malicious usage

**Attacker view** — A key step in privilege escalation — especially used to enable SeDebugPrivilege (seen with T1134 Access Token Manipulation and T1055 Process Injection). In principle, an attacker with admin-level access who enables this privilege can open other users' / SYSTEM processes, enabling credential theft (e.g. reading LSASS memory, T1003.001) and token theft. Enabling SeBackupPrivilege can also let them read files bypassing file permissions.

**Defender view** — Watch Security Event ID 4672 (Special Logon — logon with important privileges), 4673 / 4674 (use of a privileged service/object). Monitoring Sysmon Event ID 10 (ProcessAccess) for processes opening LSASS is the most effective.

Defense — grant admin accounts only as needed, enable LSA Protection (RunAsPPL), use Credential Guard, and remove SeDebugPrivilege from normal users.
