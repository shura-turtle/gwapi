---
name: ImpersonateLoggedOnUser
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Makes your thread impersonate another user (impersonation).
  Give it a token and everything that thread does afterwards — opening files,
  going to the network — is done with that user's rights. The whole process
  does not change — only that one thread.
why_use: >-
  Use it when a server wants to read files with only the client's rights, or a service
  wants to work as the logged-on user. Afterwards you must undo it with RevertToSelf.
related: [RevertToSelf, LogonUserW, DuplicateTokenEx, OpenThreadToken]
pitfalls:
  - "After impersonating, do not forget to call RevertToSelf. If you do not undo it, the thread stays as the other user and later work runs with the wrong rights."
  - "You can pass a primary token directly, but internally it is duplicated into an impersonation token. A token with too low an impersonation level (SecurityAnonymous/Identification) will fail on file/network access."
keywords: [impersonation, impersonate, token, RevertToSelf]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ImpersonateLoggedOnUser(
  HANDLE hToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Token of the user to impersonate. Either a primary token from `LogonUserW` or an impersonation token works. Needs `TOKEN_QUERY` and `TOKEN_DUPLICATE` access |

## Values

**[Required access / levels — Values →](/gwapi/en/api/impersonateloggedonuser/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hToken`** — handle to a token. Obtained from: OpenProcessToken / LogonUserW. Required access: must include `TOKEN_QUERY`, `TOKEN_DUPLICATE`.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **Access rights** | The permissions requested when obtaining a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **Token** | A bundle of one user's identity and rights. It decides who you are running as |

## Return value

On success `TRUE`, on failure `FALSE`. Insufficient token access commonly gives `ERROR_ACCESS_DENIED` (5).

## Example

```c
HANDLE hToken;
if (LogonUserW(L"alice", L".", L"password",
               LOGON32_LOGON_INTERACTIVE, LOGON32_PROVIDER_DEFAULT,
               &hToken)) {
    if (ImpersonateLoggedOnUser(hToken)) {
        /* Work as alice here */
        RevertToSelf();  /* must undo it */
    }
    CloseHandle(hToken);
}
```


## Malicious usage

**Attacker view** — This is the API that directly performs Token Impersonation (T1134.001). In concept, if an attacker puts on another user's token they have obtained using this API, their thread can act as that user — gaining that user's rights for accessing files and network shares. In privilege escalation that abuses SeImpersonatePrivilege in web servers / services (for example the "Potato" family of techniques), this API often appears at the final step.

**Defender view** — Watch Security 4624 / 4672 and Sysmon 1 (ProcessCreate) for a process unexpectedly emerging from a service process as a different user. EDRs can catch impersonation calls through API telemetry.

Defense — run services with least-privilege accounts, remove SeImpersonatePrivilege from accounts that do not need it, and keep web apps patched.
