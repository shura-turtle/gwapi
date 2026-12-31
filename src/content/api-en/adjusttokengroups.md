---
name: AdjustTokenGroups
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Enables or disables groups in a token. It does not remove a group from the
  token — the group is just switched off for now and can be switched back on
  later.
why_use: >-
  Used to temporarily disable the admin group when running with reduced
  rights, and re-enable it when needed. The counterpart for privileges is
  AdjustTokenPrivileges.
related: [AdjustTokenPrivileges, CreateRestrictedToken, CheckTokenMembership]
pitfalls:
  - "A group with SE_GROUP_MANDATORY cannot be disabled. A deny-only group cannot be re-enabled either."
  - "If not everything requested took effect, it still returns TRUE but GetLastError() returns ERROR_NOT_ALL_ASSIGNED (1300) — you must check for this."
  - "The token handle must have TOKEN_ADJUST_GROUPS access."
  - "If the PreviousState buffer is too small, it fails with ERROR_INSUFFICIENT_BUFFER (122) and ReturnLength holds the required size."
keywords: [adjust token groups, enable disable group, SE_GROUP, AdjustTokenGroups]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AdjustTokenGroups(
  HANDLE        TokenHandle,
  BOOL          ResetToDefault,
  PTOKEN_GROUPS NewState,
  DWORD         BufferLength,
  PTOKEN_GROUPS PreviousState,
  PDWORD        ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the token to modify. Needs `TOKEN_ADJUST_GROUPS` access |
| ResetToDefault | <span class="sal sal-in">[in]</span> | BOOL | If `TRUE`, all groups are reset to their default state (enabled by default) — NewState is ignored |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_GROUPS | Struct listing the groups to enable/disable — see its layout below |
| BufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of the PreviousState buffer (bytes) |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_GROUPS | [out] Buffer that receives the state before the change. `NULL` if not needed |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PDWORD | [out] Address of a variable that receives the size needed/used for PreviousState |

## Values

**[TOKEN_GROUPS struct layout, Attributes, access needed on the token handle Values →](/gwapi/en/api/adjusttokengroups/values/)**

## Terms

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the token itself. Required access: `TOKEN_ADJUST_GROUPS`. CloseHandle after use. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PTOKEN_GROUPS` | Address of a TOKEN_GROUPS struct |
| `PDWORD` | Address of a DWORD variable |
| `DWORD` | 32-bit unsigned integer. Used for sizes/flags |
| `BOOL` | True/false value. `TRUE` = success (but you still need to check ERROR_NOT_ALL_ASSIGNED) |
| **SID** | The unchanging number for each group/user (e.g. S-1-5-32-544 = Administrators) |
| **Deny-only** | A state where the group is present but can only be used to deny access, not to grant it |
| **NULL** | The value 0 meaning "nothing provided" |

## Return value

`TRUE` on success — but if not everything requested took effect, `GetLastError()` returns `ERROR_NOT_ALL_ASSIGNED` (1300). `FALSE` on failure — most commonly missing `TOKEN_ADJUST_GROUPS` access (`ERROR_ACCESS_DENIED` 5).

## Example

```c
/* Temporarily disable the Administrators group */
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_ADJUST_GROUPS | TOKEN_QUERY, &hToken);

BYTE sidBuf[SECURITY_MAX_SID_SIZE];
DWORD sidSize = sizeof(sidBuf);
CreateWellKnownSid(WinBuiltinAdministratorsSid, NULL, sidBuf, &sidSize);

TOKEN_GROUPS tg;
tg.GroupCount = 1;
tg.Groups[0].Sid = sidBuf;
tg.Groups[0].Attributes = 0;   /* no SE_GROUP_ENABLED = disabled */

DWORD retLen;
if (!AdjustTokenGroups(hToken, FALSE, &tg, 0, NULL, &retLen) ||
    GetLastError() == ERROR_NOT_ALL_ASSIGNED) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
CloseHandle(hToken);
```
