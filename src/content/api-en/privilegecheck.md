---
name: PrivilegeCheck
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether a token contains the required privileges and has them enabled.
  Give it a list of privileges and you can choose to check "are they all present / is any one present".
why_use: >-
  Used when a server/service checks a client's token and decides whether to allow a special operation.
  For example, only allowing shutdown if SeShutdownPrivilege
  is present.
related: [LookupPrivilegeValueW, AdjustTokenPrivileges, CheckTokenMembership]
pitfalls:
  - "ClientToken must be an impersonation token, and TOKEN_QUERY access is required. Giving a primary token often fails — duplicate it first with DuplicateToken."
  - "A privilege that is present but disabled counts as not present. If needed, enable it first with AdjustTokenPrivileges."
  - "After the check, privileges whose Attributes in PRIVILEGE_SET gain the SE_PRIVILEGE_USED_FOR_ACCESS mark are the ones actually used — useful for auditing."
keywords: [privilege check, check privilege, PRIVILEGE_SET, PrivilegeCheck]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PrivilegeCheck(
  HANDLE         ClientToken,
  PPRIVILEGE_SET RequiredPrivileges,
  LPBOOL         pfResult
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ClientToken | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the client token to check. An impersonation token + `TOKEN_QUERY` access are required |
| RequiredPrivileges | <span class="sal sal-inout">[in, out]</span> | PPRIVILEGE_SET | Struct listing the required privileges — see its layout below |
| pfResult | <span class="sal sal-out">[out]</span> | LPBOOL | [out] Address of the variable the result will be put into — `TRUE` = what is required is present |

## Values

**[PRIVILEGE_SET struct layout, Control, Attributes, access required on the token handle Values →](/gwapi/en/api/privilegecheck/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the token itself. Here it is the client's impersonation token. CloseHandle it when done. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PPRIVILEGE_SET` | The address of a PRIVILEGE_SET struct |
| `LPBOOL` | The address of a BOOL variable. The result is written here |
| `BOOL` | A true/false value. Return `TRUE` = the check succeeded (the answer is in pfResult) |
| **Privilege** | A special permission (SeDebugPrivilege, etc.). Even if it is in the token, it cannot be used while disabled |
| **LUID** | The 64-bit number of each privilege. Convert from the name with LookupPrivilegeValueW |
| **Impersonation token** | Another person's identity that a thread temporarily puts on |

## Return value

`TRUE` if the check succeeds, with the actual answer in `pfResult`. `FALSE` on failure — most often the token is not an impersonation token / does not include `TOKEN_QUERY` access.

## Example

```c
/* check whether SeShutdownPrivilege is enabled in the current thread token */
HANDLE hToken;
OpenThreadToken(GetCurrentThread(), TOKEN_QUERY, TRUE, &hToken);

PRIVILEGE_SET ps;
ps.PrivilegeCount = 1;
ps.Control = PRIVILEGE_SET_ALL_NECESSARY;
LookupPrivilegeValueW(NULL, L"SeShutdownPrivilege",
                      &ps.Privilege[0].Luid);
ps.Privilege[0].Attributes = 0;

BOOL ok = FALSE;
if (!PrivilegeCheck(hToken, &ps, &ok)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf(ok ? "has the privilege\n" : "missing/disabled\n");
CloseHandle(hToken);
```
