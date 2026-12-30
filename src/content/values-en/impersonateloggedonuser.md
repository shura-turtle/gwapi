---
title: "ImpersonateLoggedOnUser values"
api: "ImpersonateLoggedOnUser"
slug_ref: "impersonateloggedonuser"
---

All the values used on this page are collected here — no need to look anywhere else.

## Required access / levels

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
