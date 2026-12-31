---
name: CreateRestrictedToken
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Duplicates an existing token into a new token with reduced rights.
  Groups can be disabled, privileges removed, and restricting SIDs added.
  A foundational API for building sandboxes.
why_use: >-
  Used to run untrusted code (a browser tab, a document parser) with few
  rights. The Chrome sandbox and UAC's limited token are built on this
  idea.
related: [IsTokenRestricted, DuplicateTokenEx, AdjustTokenGroups]
pitfalls:
  - "Rights can only be reduced, never increased. Groups/privileges not in the original token cannot be added."
  - "If the original token is primary, the result is primary; if impersonation, impersonation."
  - "The original token handle must have TOKEN_DUPLICATE access."
  - "With WRITE_RESTRICTED, restricting SIDs are only checked for write access — note that reading still works as normal."
keywords: [restricted token, sandbox, reduce rights, LUA, CreateRestrictedToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateRestrictedToken(
  HANDLE               ExistingTokenHandle,
  DWORD                Flags,
  DWORD                DisableSidCount,
  PSID_AND_ATTRIBUTES  SidsToDisable,
  DWORD                DeletePrivilegeCount,
  PLUID_AND_ATTRIBUTES PrivilegesToDelete,
  DWORD                RestrictedSidCount,
  PSID_AND_ATTRIBUTES  SidsToRestrict,
  PHANDLE              NewTokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExistingTokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the original token. Needs `TOKEN_DUPLICATE` access |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | Flags such as `DISABLE_MAX_PRIVILEGE` — see the table below |
| DisableSidCount | <span class="sal sal-in">[in]</span> | DWORD | Number of group SIDs to disable |
| SidsToDisable | <span class="sal sal-in">[in]</span> | PSID_AND_ATTRIBUTES | List (array) of group SIDs to disable. `NULL` + count 0 if none |
| DeletePrivilegeCount | <span class="sal sal-in">[in]</span> | DWORD | Number of privileges to remove |
| PrivilegesToDelete | <span class="sal sal-in">[in]</span> | PLUID_AND_ATTRIBUTES | List of privileges (LUIDs) to remove. `NULL` + count 0 if none |
| RestrictedSidCount | <span class="sal sal-in">[in]</span> | DWORD | Number of restricting SIDs |
| SidsToRestrict | <span class="sal sal-in">[in]</span> | PSID_AND_ATTRIBUTES | List of restricting SIDs — access requires these SIDs to be allowed too |
| NewTokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | [out] Address of the variable that receives the new token's handle |

## Values

**[Flags, SID_AND_ATTRIBUTES.Attributes, access needed on the original token values →](/gwapi/en/api/createrestrictedtoken/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the token itself. CloseHandle it when done. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `PHANDLE` | Address of the variable that receives a handle (`&hNew`) |
| `PSID_AND_ATTRIBUTES` | Address of an array of SID + attribute pairs |
| `PLUID_AND_ATTRIBUTES` | Address of an array of privilege LUID + attribute pairs |
| `DWORD` | 32-bit unsigned integer. Used for flags/counts |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Restricting SID** | A list of SIDs checked additionally during access checks. Both the normal list and this list must allow, so rights shrink |
| **Privilege** | A special permission (for example SeDebugPrivilege = permission to debug other processes) |
| **LUID** | The 64-bit number of each privilege. Converted from a name with LookupPrivilegeValueW |
| **NULL** | The value 0, meaning "nothing supplied" |

## Return value

`TRUE` on success, with the new token in NewTokenHandle. `FALSE` on failure — most often missing `TOKEN_DUPLICATE` access (`ERROR_ACCESS_DENIED` 5).

## Example

```c
HANDLE hToken, hRestricted;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_DUPLICATE | TOKEN_QUERY, &hToken);

/* remove all privileges + admin group deny-only (UAC limited style) */
if (!CreateRestrictedToken(hToken,
                           DISABLE_MAX_PRIVILEGE | LUA_TOKEN,
                           0, NULL, 0, NULL, 0, NULL,
                           &hRestricted)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
printf("restricted: %d\n", IsTokenRestricted(hRestricted));
CloseHandle(hRestricted);
CloseHandle(hToken);
```
