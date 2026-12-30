---
title: "DuplicateTokenEx values"
api: "DuplicateTokenEx"
slug_ref: "duplicatetokenex"
---

All the values used on this page are collected here — no need to look elsewhere.

## TokenType / ImpersonationLevel values

| Name | Hex | Meaning |
|---|---|---|
| `TokenElevationTypeDefault` | `0x1 (1)` | Default (no UAC / not admin) |
| `TokenElevationTypeFull` | `0x2 (2)` | Full elevated token |
| `TokenElevationTypeLimited` | `0x3 (3)` | Limited token (UAC) |
| `TokenPrimary` | `0x1 (1)` | Primary token |
| `TokenImpersonation` | `0x2 (2)` | Impersonation token |
| `SecurityAnonymous` | `0x0 (0)` | Anonymous |
| `SecurityIdentification` | `0x1 (1)` | Identification |
| `SecurityImpersonation` | `0x2 (2)` | Impersonation |
| `SecurityDelegation` | `0x3 (3)` | Delegation |
| `SECURITY_MANDATORY_UNTRUSTED_RID` | `0x0000` | Untrusted integrity |
| `SECURITY_MANDATORY_LOW_RID` | `0x1000` | Low integrity |
| `SECURITY_MANDATORY_MEDIUM_RID` | `0x2000` | Medium integrity (normal user) |
| `SECURITY_MANDATORY_MEDIUM_PLUS_RID` | `0x2100` | Medium-plus |
| `SECURITY_MANDATORY_HIGH_RID` | `0x3000` | High integrity (admin) |
| `SECURITY_MANDATORY_SYSTEM_RID` | `0x4000` | System integrity |
| `SECURITY_MANDATORY_PROTECTED_PROCESS_RID` | `0x5000` | Protected process |

## dwDesiredAccess — TOKEN_*

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Right to assign as a primary token |
| `TOKEN_DUPLICATE` | `0x0002` | Right to duplicate |
| `TOKEN_IMPERSONATE` | `0x0004` | Right to impersonate |
| `TOKEN_QUERY` | `0x0008` | Right to query |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Right to query the source |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Right to adjust privileges |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Right to adjust groups |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Right to adjust defaults |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Right to adjust the session ID |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | All access |
| `TOKEN_READ` | `0x20008` | Read access set |
| `TOKEN_WRITE` | `0x200E0` | Write access set |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL |
