---
name: CreateProcessWithLogonW
dll: advapi32.dll
header: winbase.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Starts a process as a user given a username and password. The API
  behind Windows' "Run as different user". No need to obtain a token
  beforehand — having the password is enough.
why_use: >-
  Used to run a tool with an admin account, or test a program as another
  user. For the situation where you have a password but no token.
related: [CreateProcessWithTokenW, CreateProcessAsUserW, LogonUserW]
pitfalls:
  - "It only works while the Secondary Logon service (seclogon) is running. If the service is stopped, it fails."
  - "lpCommandLine must be a writable buffer (do not pass a const string directly)."
  - "Do not hard-code the password in your code. Clear it with SecureZeroMemory after use."
  - "With LOGON_NETCREDENTIALS_ONLY the process runs as yourself — the supplied account is only used when accessing files/shares over the network. The same as runas /netonly."
keywords: [run as, logon, password, run as another user, CreateProcessWithLogon]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessWithLogonW(
  LPCWSTR               lpUsername,
  LPCWSTR               lpDomain,
  LPCWSTR               lpPassword,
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
| lpUsername | <span class="sal sal-in">[in]</span> | LPCWSTR | Which user to run as — the username. UPN form `user@domain` also works (then leave lpDomain `NULL`) |
| lpDomain | <span class="sal sal-in">[in]</span> | LPCWSTR | Domain name. For a local account, `.` (a dot) or the machine name |
| lpPassword | <span class="sal sal-in">[in]</span> | LPCWSTR | That user's password (as plain text) |
| dwLogonFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOGON_WITH_PROFILE` / `LOGON_NETCREDENTIALS_ONLY` — see the table below. 0 if not needed |
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | EXE path. Can be left `NULL` and put in the command line |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command-line string. Must be a writable buffer |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_NEW_CONSOLE`, `CREATE_UNICODE_ENVIRONMENT`, etc. — see the table below |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment block. With `NULL`, Windows builds that user's environment |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Starting folder. `NULL` means the current folder |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window information. Fill in `cb` first |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | Struct that receives the process/thread handles and PID |

## Values

**[dwLogonFlags (LOGON_*), dwCreationFlags (CREATE_*) values →](/gwapi/en/api/createprocesswithlogonw/values/)**

## Terms

### Handle details

- **Returned handles** — `pi.hProcess` and `pi.hThread` are handles. CloseHandle both when done. If not closed, the process object remains even after the child finishes.
- **Types cannot be mixed** — passing a process handle where a token is expected fails.

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it |
| `LPWSTR` | Address of a writable Unicode string buffer |
| `DWORD` | 32-bit unsigned integer. Used for flags |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Secondary Logon service** | The Windows service (seclogon) that starts processes as another user. This API calls it — so the caller needs no special privilege; the service does the impersonation |
| **Profile** | A user's registry (HKCU) and folders. If not loaded, the program cannot read HKCU |
| **NULL** | The value 0, meaning "nothing / not supplied" |

## Return value

`TRUE` on success. The most common failure reasons — wrong password (`ERROR_LOGON_FAILURE` 1326), no such user, seclogon service stopped.

## Example

```c
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\cmd.exe";

if (!CreateProcessWithLogonW(L"admin", L".", L"password",
                             LOGON_WITH_PROFILE, NULL, cmd,
                             CREATE_NEW_CONSOLE, NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```

## Malicious usage

**Attacker view** — Opening a process as another user given a username/password — used for lateral movement / privilege escalation with stolen credentials (related to T1078 Valid Accounts). Legitimate tools like runas use this API too.

**Defender view** — LogonType 2 / secondary logons appearing in Security Event 4624 (logon), and parent-child user mismatches in Sysmon 1, are the signals. Many logon failures (4625) in a short time followed by a success is a sign of credential guessing.

Defense — alert on secondary logons (4624) and user-mismatch process creation, and tier admin credentials.
