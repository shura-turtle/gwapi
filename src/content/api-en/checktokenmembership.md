---
name: CheckTokenMembership
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether a token contains a group SID and that group is enabled.
  The simplest API for asking "is this user in the Administrators group?"
why_use: >-
  Used to check whether someone is an admin, or to enable a feature only for
  members of a specific group. More precise than IsUserAnAdmin — you choose
  exactly which group to check.
related: [GetTokenInformation, CreateWellKnownSid, IsTokenRestricted]
pitfalls:
  - "In a UAC-filtered admin token, the Administrators SID is deny-only, so this API returns FALSE. That is not a bug — before elevation, the admin rights really are not there yet."
  - "Passing NULL for TokenHandle checks the current thread's impersonation token (or the process token if there is none)."
  - "If the group is present but disabled, it returns FALSE. To check presence alone, inspect GetTokenInformation(TokenGroups) yourself."
keywords: [check token membership, admin check, group member, CheckTokenMembership]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CheckTokenMembership(
  HANDLE TokenHandle,
  PSID   SidToCheck,
  PBOOL  IsMember
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Handle to the token to check. Must be an impersonation token with `TOKEN_QUERY` access. `NULL` means the current thread/process token |
| SidToCheck | <span class="sal sal-in">[in]</span> | PSID | Address of the group SID to check for. Can be built with CreateWellKnownSid |
| IsMember | <span class="sal sal-out">[out]</span> | PBOOL | [out] Address of the variable that receives the answer — `TRUE` = member of the group and it is enabled |

## Values

**[Common well-known SIDs, access values needed for a token handle →](/gwapi/en/api/checktokenmembership/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows — not the token itself. Passing `NULL` uses the current thread's token. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `PSID` | Address of a SID. A SID is the unchanging number identifying each user/group |
| `PBOOL` | Address of a BOOL variable. The API writes the answer there |
| `BOOL` | True/false value. As a return value, `TRUE` = the check succeeded (the answer is in IsMember) |
| **Deny-only SID** | A group present in the token that can only be used to deny, never to allow. Administrators looks like this in a UAC-filtered admin token |
| **NULL** | The value 0, meaning "nothing supplied" |

## Return value

`TRUE` if the check succeeded, with the actual answer in `IsMember`. `FALSE` on failure — most often a bad token handle or missing `TOKEN_QUERY` access.

## Example

```c
BYTE sidBuf[SECURITY_MAX_SID_SIZE];
DWORD sidSize = sizeof(sidBuf);
CreateWellKnownSid(WinBuiltinAdministratorsSid, NULL, sidBuf, &sidSize);

BOOL isAdmin = FALSE;
if (!CheckTokenMembership(NULL, sidBuf, &isAdmin)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf(isAdmin ? "is admin\n" : "not admin\n");
```
