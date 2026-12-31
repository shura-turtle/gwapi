---
name: DuplicateToken
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Duplicates an existing token to make a new impersonation token.
  When duplicating, you choose the impersonation level (how much trust
  to grant).
why_use: >-
  Duplicating a token to use when you want a thread to run briefly as
  another user (ImpersonateLoggedOnUser / SetThreadToken). If you want
  a primary token, you have to use DuplicateTokenEx — this API only
  produces an impersonation token.
related: [DuplicateTokenEx, ImpersonateLoggedOnUser, OpenThreadToken]
pitfalls:
  - "This API only produces an impersonation token. If you need a primary token for CreateProcessAsUserW, use DuplicateTokenEx."
  - "The original token handle must include TOKEN_DUPLICATE access."
  - "The duplicated token handle must be CloseHandle-d when you are done."
  - "A token duplicated at the SecurityIdentification level cannot be used to impersonate — you can only know who it is."
keywords: [duplicate token, impersonation level, DuplicateToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateToken(
  HANDLE                       ExistingTokenHandle,
  SECURITY_IMPERSONATION_LEVEL ImpersonationLevel,
  PHANDLE                      DuplicateTokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExistingTokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | The handle of the original token to duplicate. Needs `TOKEN_DUPLICATE` access |
| ImpersonationLevel | <span class="sal sal-in">[in]</span> | SECURITY_IMPERSONATION_LEVEL | The trust level of the duplicated token — see the enum table below |
| DuplicateTokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | [out] The address of the variable the new token's handle is put into (`&hNew`) |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### The full SECURITY_IMPERSONATION_LEVEL enum

Impersonation means running briefly while posing as another user. The higher the level, the more the impersonator is allowed to do.

| Value name | Number | Meaning |
|---|---|---|
| `SecurityAnonymous` | 0 | You cannot even know who it is. The lowest level |
| `SecurityIdentification` | 1 | You are allowed to know who it is (check name/groups) but cannot run as them |
| `SecurityImpersonation` | 2 | You can run as them on this machine only. The normally used level |
| `SecurityDelegation` | 3 | You can continue as them as far as other machines (the network). The highest, most dangerous level |

You cannot duplicate to a higher level than the original token's level — you can only reduce it.

### Access needed on the original token

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | The right to duplicate the token |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Not the token itself. Where you get it: OpenProcessToken / OpenThreadToken / LogonUserW. CloseHandle when done. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PHANDLE` | The address of the variable to put the handle in. Declare `HANDLE hNew;` and give `&hNew` |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| **Impersonation token** | Another person's identity that a thread briefly wears. Not the same as the process's own primary token |
| **Enum** | A list of named numbers. Made so you can write names instead of numbers |

## Return value

On success `TRUE` and the new token in DuplicateTokenHandle. On failure `FALSE` — most often because `TOKEN_DUPLICATE` access is missing (`ERROR_ACCESS_DENIED` 5).

## Example

```c
HANDLE hImp = NULL;
if (!DuplicateToken(hToken, SecurityImpersonation, &hImp)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
ImpersonateLoggedOnUser(hImp);
/* ... work as that user ... */
RevertToSelf();
CloseHandle(hImp);
```


## Malicious usage

**Attacker view** — It is a main API of Access Token Manipulation — Token Impersonation/Theft (T1134.001). In principle, an attacker can copy an admin/SYSTEM process's token with this API and act while posing as that user — for example running commands as SYSTEM, or looking into another user's files. This is one of the most commonly used privilege escalation paths.

**Defender view** — Watch Security Event ID 4624 (Logon) for unusual account changes with Logon Type 9 (NewCredentials) / Type 2, and 4672 (Special Logon). Processes opening another process to take its token in Sysmon Event ID 10 (ProcessAccess) are also a sign.

Defense — Enable LSA Protection to protect admin/SYSTEM tokens, do not do daily work with an admin account, and restrict SeImpersonatePrivilege to service accounts only.
