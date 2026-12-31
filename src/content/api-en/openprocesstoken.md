---
name: OpenProcessToken
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Opens a process's <b>access token</b>. A token is like an "ID card" saying who the process
  is (user SID), which groups it belongs to, and what privileges it has.
  Windows looks at this card every time a file is opened and every time permissions are checked.
why_use: >-
  If you want to enable your own privilege (e.g. SeDebugPrivilege), check whether you are admin,
  or duplicate a token, you first get a token handle with this API.
  It is the first step of the privilege-enable chain.
related: [OpenThreadToken, GetTokenInformation, AdjustTokenPrivileges, DuplicateTokenEx]
pitfalls:
  - "CloseHandle the token handle when done. Do not mix it up with the process handle — it is a separate handle."
  - "Always asking for TOKEN_ALL_ACCESS easily gets ERROR_ACCESS_DENIED on another user's process. Ask only for the access you need."
keywords: [token, access token, privilege, OpenProcessToken, token handle, TOKEN_QUERY]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL OpenProcessToken(
  HANDLE  ProcessHandle,
  DWORD   DesiredAccess,
  PHANDLE TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process whose token you want. For your own process, `GetCurrentProcess()` |
| DesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | What permissions you need on the token. `TOKEN_QUERY` = just read information, `TOKEN_ADJUST_PRIVILEGES` = to enable/disable privileges, `TOKEN_DUPLICATE` = to duplicate it |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | Address of the variable the token handle will be put into on success |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/en/api/openprocesstoken/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Where it comes from: OpenProcess / CreateProcessW (NtOpenProcess for NT). Required rights: only within the PROCESS_* access requested — e.g. PROCESS_VM_READ for reading.
- **`TokenHandle`** — a token handle. Where it comes from: OpenProcessToken / LogonUserW. Required rights: only within the requested access such as TOKEN_QUERY / TOKEN_DUPLICATE.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `PHANDLE` | The address (pointer) of the variable the handle will be put into. The API writes the new number there (OUT) |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Token** | A user's identity plus their rights, collected together. It decides who you are running as |

## Return value

Non-zero (`TRUE`) on success; on failure `FALSE`, and check `GetLastError()`. The most common failure — asking for another user / SYSTEM process's token and not getting access (`ERROR_ACCESS_DENIED` 5). Your own process token normally does not fail.

## Example

```c
HANDLE hToken;
if (!OpenProcessToken(GetCurrentProcess(),
                      TOKEN_QUERY | TOKEN_ADJUST_PRIVILEGES, &hToken)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... AdjustTokenPrivileges(hToken, ...) ... */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — It is the first step of Token Theft (T1134.001). In concept, an attacker first opens an admin/SYSTEM process's token with this API, then copies it with DuplicateToken and impersonates it. It is also used when opening your own token to enable SeDebugPrivilege before credential access (T1003). That is why a call to this API is often the start of a token-stealing chain.

**Defender view** — Look in Sysmon Event ID 10 (ProcessAccess) for processes opening other processes (especially LSASS, winlogon, services.exe). Security 4673/4674 (privileged object access) also helps.

Defense — enable LSA Protection (RunAsPPL), protect admin processes, and do not give normal users SeDebugPrivilege.
