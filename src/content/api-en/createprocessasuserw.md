---
name: CreateProcessAsUserW
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Starts a new process as another user, using that user's token.
  CreateProcessW only starts as yourself — this starts as the token's
  owner. Services use it to open a program on the logged-on user's
  desktop.
why_use: >-
  Used to open a UI program in the user's session from a SYSTEM service,
  or for an admin tool to run a program under another account.
related: [DuplicateTokenEx, LogonUserW, ImpersonateLoggedOnUser]
pitfalls:
  - "The token must be a primary token. If you only have an impersonation token, convert it with DuplicateTokenEx first."
  - "The caller needs SeAssignPrimaryTokenPrivilege and SeIncreaseQuotaPrivilege (SYSTEM normally has them). Without them, ERROR_PRIVILEGE_NOT_HELD (1314)."
  - "Session/desktop matters — services run in session 0. To appear on the desktop the user sees, the token's session ID must be right, and STARTUPINFO's lpDesktop often needs to be 'winsta0\\default'. The environment block should also be built for the user separately with CreateEnvironmentBlock."
keywords: [create process as user, primary token, session, desktop, CreateProcessAsUser]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessAsUserW(
  HANDLE                hToken,
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
  LPSECURITY_ATTRIBUTES lpProcessAttributes,
  LPSECURITY_ATTRIBUTES lpThreadAttributes,
  BOOL                  bInheritHandles,
  DWORD                 dwCreationFlags,
  LPVOID                lpEnvironment,
  LPCWSTR               lpCurrentDirectory,
  LPSTARTUPINFOW        lpStartupInfo,
  LPPROCESS_INFORMATION lpProcessInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | The <b>primary</b> token of the user to start the process as. Needs `TOKEN_QUERY`, `TOKEN_DUPLICATE`, `TOKEN_ASSIGN_PRIMARY` access |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE path. Can be left `NULL` and put in the command line instead |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command-line string. Must be a writable buffer (not const) |
| lpProcessAttributes / lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |
| bInheritHandles | <span class="sal sal-in">[in]</span> | BOOL | Whether handles are inherited by the child |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_UNICODE_ENVIRONMENT`, `CREATE_NEW_CONSOLE`, etc. |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block. Build it with `CreateEnvironmentBlock` for the user's environment; `NULL` gives the caller's environment |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Starting folder. `NULL` means the current folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window/desktop information. Fill in `cb` first; set `lpDesktop` if needed |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | Struct that receives the process/thread handles and PID |

## Values

**[dwCreationFlags (CREATE_*), STARTUPINFOW.dwFlags (STARTF_*), STARTUPINFOW.wShowWindow (SW_*) values →](/gwapi/en/api/createprocessasuserw/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hToken`** — a handle to a token. Obtained from: OpenProcessToken / LogonUserW. Access needed: must include `TOKEN_QUERY`, `TOKEN_DUPLICATE`, `TOKEN_ASSIGN_PRIMARY`.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a big enough buffer in advance |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; too small and data is cut off / overflows |
| **Struct** | A bundle of related data. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |
| **Access rights** | The permissions requested when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |
| **Token** | A user's identity + rights bundled together. It decides who you are running as |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

`TRUE` on success. The most common failure reasons — missing privilege (`ERROR_PRIVILEGE_NOT_HELD` 1314), insufficient token access (`ERROR_ACCESS_DENIED` 5). CloseHandle the returned process/thread handles.

## Example

```c
STARTUPINFOW si = { sizeof(si) };
si.lpDesktop = L"winsta0\\default";
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";

if (!CreateProcessAsUserW(hPrimaryToken, NULL, cmd, NULL, NULL, FALSE,
                          CREATE_UNICODE_ENVIRONMENT, envBlock, NULL,
                          &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Because it opens a process with another user's token, it is often the final step of a token theft / impersonation chain — opening a process as system / admin with a stolen token for privilege escalation (T1134 Access Token Manipulation). Services use it legitimately, but it requires SeAssignPrimaryTokenPrivilege.

**Defender view** — In Sysmon Event 1, a process whose user differs from the parent process's user, or a SYSTEM process appearing from an unusual parent, is the signal. Correlate with token / logon events in the Security log.

Defense — alert on process creation with a user mismatch in Sysmon 1, and restrict accounts holding SeAssignPrimaryTokenPrivilege.
