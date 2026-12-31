---
title: "What is a Token / Privilege"
description: "A token is a process's identity: user + rights. A privilege is one special right."
---

**A token is a process's identity card**: which user it runs as, what rights it has. A **privilege** is one special right, e.g. debug.

| Item | Meaning |
|---|---|
| User SID | User's identifying number |
| Groups | User's groups (Administrators, etc.) |
| Privilege | Special right, e.g. SeDebugPrivilege |
| Impersonation | Temporarily acting as another user |

- Inspect with OpenProcessToken.
- Full Administrators rights only when running as admin (UAC) — two token levels.
- SeDebugPrivilege opens other processes easily; debuggers need it.

## Related APIs

[OpenProcessToken](/gwapi/en/api/openprocesstoken/) · [AdjustTokenPrivileges](/gwapi/en/api/adjusttokenprivileges/) · [CreateProcessAsUserW](/gwapi/en/api/createprocessasuserw/)
