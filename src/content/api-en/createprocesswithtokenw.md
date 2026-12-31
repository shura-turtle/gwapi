---
name: CreateProcessWithTokenW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows Vista+
summary: >-
  Starts a process as the user who owns a token you hold. Similar to
  CreateProcessAsUserW, but this goes through the Secondary Logon service
  and has an option to load the profile.
why_use: >-
  Used by an admin tool / service that already has another user's token
  to open a program as that user. No password needed.
related: [CreateProcessWithLogonW, CreateProcessAsUserW, DuplicateTokenEx]
pitfalls:
  - "The token must be a primary token. If you only have an impersonation token, convert it to primary with DuplicateTokenEx first."
  - "The caller needs SeImpersonatePrivilege (admin and SYSTEM normally have it). Without it, ERROR_PRIVILEGE_NOT_HELD (1314)."
  - "The token handle must have TOKEN_QUERY, TOKEN_DUPLICATE, TOKEN_ASSIGN_PRIMARY access."
  - "lpCommandLine must be a writable buffer."
keywords: [create process with token, primary token, SeImpersonate, CreateProcessWithToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessWithTokenW(
  HANDLE                hToken,
  DWORD                 dwLogonFlags,
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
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
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the <b>primary</b> token of the user to start the process as. Needs `TOKEN_QUERY \| TOKEN_DUPLICATE \| TOKEN_ASSIGN_PRIMARY` access |
| dwLogonFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOGON_WITH_PROFILE` / `LOGON_NETCREDENTIALS_ONLY` — see the table below. 0 if not needed |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE path. Can be left `NULL` and put in the command line |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command-line string. Must be a writable buffer |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_NEW_CONSOLE`, `CREATE_UNICODE_ENVIRONMENT`, etc. — see the table below |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block. With `NULL`, you get the token owner's environment |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Starting folder. `NULL` means the current folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window/desktop information. Fill in `cb` first |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | Struct that receives the process/thread handles and PID |

## Values

**[dwLogonFlags (LOGON_*), dwCreationFlags (CREATE_*), access needed on hToken values →](/gwapi/en/api/createprocesswithtokenw/values/)**

## Terms

### Handle details

- **`hToken`** — a handle to a token. Obtained from: LogonUserW, or OpenProcessToken then converting to primary with DuplicateTokenEx. See the table above for the access needed.
- **Primary token** — a process's own identity. **Impersonation token** — another person's identity a thread temporarily wears. This API only accepts primary.
- CloseHandle `pi.hProcess` / `pi.hThread` when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` / `LPWSTR` | Address of a Unicode string. With C it is read-only; without, a writable buffer |
| `DWORD` | 32-bit unsigned integer. Used for flags |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **SeImpersonatePrivilege** | Permission to impersonate another user. Admin/SYSTEM normally have it; ordinary users do not |
| **Token** | A user's identity + rights bundled together |
| **NULL** | The value 0, meaning "nothing / not supplied" |

## Return value

`TRUE` on success. The most common failure reasons — missing SeImpersonatePrivilege (`ERROR_PRIVILEGE_NOT_HELD` 1314), token not primary / insufficient access (`ERROR_ACCESS_DENIED` 5).

## Example

```c
/* hPrimary = primary token converted with DuplicateTokenEx */
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";

if (!CreateProcessWithTokenW(hPrimary, LOGON_WITH_PROFILE, NULL, cmd,
                             CREATE_NEW_CONSOLE, NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Opening a process as a token's user given that token — used to run impersonating someone else with a stolen / duplicated token (T1134.001 Token Impersonation/Theft). A way into a logged-on user's session without knowing their credentials.

**Defender view** — Parent and child users differing in Sysmon 1, and a non-service process spawning a child as another user, are suspicious. The earlier token-duplication step can be seen by EDR / ETW and should be correlated with logon events in the Security log.

Defense — monitor process creation where the user changes (Sysmon 1) and enable token-duplication telemetry in your EDR.
