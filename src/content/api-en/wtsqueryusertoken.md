---
name: WTSQueryUserToken
dll: wtsapi32.dll
header: wtsapi32.h
category: security-token
status: documented
min_windows: Windows Vista+
summary: >-
  Gets the primary token of the user logged on in a session.
  A session is like a room where a user is logged on —
  services run in session 0 and users are separate, in session 1, 2, and so on.
why_use: >-
  If a SYSTEM service wants to open a program on the logged-on user's desktop,
  it first takes the user token with this API, then starts it as that user with
  CreateProcessAsUserW. This is the standard way to put a program from a service
  into the user session.
related: [CreateProcessAsUserW, LoadUserProfileW, DuplicateTokenEx]
pitfalls:
  - "The caller must be running as LocalSystem and hold SeTcbPrivilege. Running as admin is not enough — you get ERROR_PRIVILEGE_NOT_HELD (1314) / ERROR_ACCESS_DENIED (5)."
  - "Session 0 is the services' session — there is no user logon, so you get no token. First find a session ID that really has a user, with WTSGetActiveConsoleSessionId or WTSEnumerateSessionsW."
  - "The token you get back is a primary token — it can be used directly in CreateProcessAsUserW. To impersonate, first duplicate it into an impersonation token with DuplicateTokenEx."
  - "CloseHandle the token when you are done. A token leak is a security problem — do not give it to another process."
  - "Even for an admin user, the token you get back can be a UAC filtered (reduced-rights) token."
keywords: [WTSQueryUserToken, session token, LocalSystem, SeTcbPrivilege, service user session, session 0, get token]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WTSQueryUserToken(
  ULONG   SessionId,
  PHANDLE phToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SessionId | <span class="sal sal-in">[in]</span> | ULONG | Number of the session whose token you want. How to find it: `WTSGetActiveConsoleSessionId()` (the current console user) or `WTSEnumerateSessionsW` (list of all sessions) |
| phToken | <span class="sal sal-out">[out]</span> | PHANDLE | Address of the HANDLE variable the token handle is written back into. On success you get a primary token |

## Values

**[Special session values, required privilege and common errors, access included in the returned token Values →](/gwapi/en/api/wtsqueryusertoken/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`*phToken`** — handle of the token you get back. Type: primary token handle. Where it comes from: this API itself. Close it with `CloseHandle` when done.
- **Types cannot be mixed** — passing a token handle where a file/process is expected gives an error.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `ULONG` | 32-bit unsigned integer (same size as DWORD) |
| `PHANDLE` | Address of a HANDLE variable. The API writes the handle back there |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Session** | A separate room for one logon. Services are session 0, users start from session 1 |
| **LocalSystem** | The machine account with the highest rights that Windows services run as (SYSTEM) |
| **Primary token** | The token that defines the user a whole process runs as. An impersonation token is only for one thread |
| **Privilege** | A special right inside a token (for example SeTcbPrivilege). Not the same as access rights |
| **NULL** | The value 0, meaning nothing / not supplied |

## Return value

`TRUE` on success, with the user's primary token handle in `*phToken`. `FALSE` on failure — `ERROR_PRIVILEGE_NOT_HELD` (1314) if not LocalSystem, `ERROR_NO_TOKEN` (1008) if the session has no user.

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

/* Must be called from inside a LocalSystem service */
DWORD sessionId = WTSGetActiveConsoleSessionId();
HANDLE hToken = NULL;
if (!WTSQueryUserToken(sessionId, &hToken)) {
    printf("fail: %lu\n", GetLastError());  /* 1314 means not SYSTEM */
    return 1;
}
/* ... start a program on the user desktop with CreateProcessAsUserW(hToken, ...) ... */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — It is one route for Token Theft (T1134.001). In principle, an attacker at SYSTEM level can use this API to take the logged-on user's token directly and open a process as that user — for example showing a program on the user's desktop from a SYSTEM service, or going in and taking the user's credentials. It is seen in session-hijacking style attacks.

**Defender view** — To check — look in Security 4624/4672 and Sysmon 1 (ProcessCreate) for a process coming out as the user from a SYSTEM parent. Note that only SYSTEM can call this API, so the calling process is already highly privileged.

Defense — preventing SYSTEM/admin level from being reached is the main thing — keep patches applied, restrict admin accounts, and run services with the least rights.
