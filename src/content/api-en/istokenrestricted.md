---
name: IsTokenRestricted
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether a token is a restricted token (a token with reduced rights).
  Returns TRUE for tokens made with CreateRestrictedToken.
why_use: >-
  Use it when you want to know whether you are running in a sandbox / with reduced rights.
  For example, a program checks its own token and disables some
  functionality if its rights are reduced.
related: [CreateRestrictedToken, CheckTokenMembership, GetTokenInformation]
pitfalls:
  - "A FALSE return can mean 'not restricted' or 'it failed'. To tell them apart, call SetLastError(0) before the call and check GetLastError() afterwards — 0 means it really is not restricted."
  - "The token handle must include TOKEN_QUERY access."
keywords: [check restricted token, sandbox, IsTokenRestricted]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsTokenRestricted(
  HANDLE TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the token to check. Needs `TOKEN_QUERY` access |

## Values

There are no flag values. What you need to know is what a restricted token is.

### Characteristics of a restricted token

| Characteristic | Meaning |
|---|---|
| Includes a restricted SID list | On an access check, both the normal SID list and the restricted list must allow it — so rights are fewer |
| Some groups are deny-only | Those groups can no longer be used to grant access |
| Some privileges are removed | For example, SeDebugPrivilege is no longer present |

### Access required on the token handle

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Permission to read token information |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the token itself. Obtained from: OpenProcessToken / OpenThreadToken. CloseHandle when done. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. In this API the return itself is the answer — `TRUE` = it is restricted |
| **Restricted token** | A token derived from the original with reduced rights. Used in sandboxes |
| **SID** | The unchanging number of each user/group |

## Return value

`TRUE` if restricted, `FALSE` if not. Since failure also returns `FALSE`, to distinguish reliably call `SetLastError(0)` first and check `GetLastError()`.

## Example

```c
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);

SetLastError(0);
BOOL restricted = IsTokenRestricted(hToken);
if (!restricted && GetLastError() != 0) {
    printf("fail: %lu\n", GetLastError());
} else {
    printf(restricted ? "restricted token\n" : "normal token\n");
}
CloseHandle(hToken);
```
