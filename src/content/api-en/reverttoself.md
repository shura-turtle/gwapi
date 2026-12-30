---
name: RevertToSelf
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Removes impersonation and puts your thread back to being the process's original user.
  The counterpart of ImpersonateLoggedOnUser — if you start impersonating,
  you must end it with this.
why_use: >-
  To work again with your own service privileges after working as the client.
  If you forget to remove it, the following work will also wrongly run with the client's privileges.
related: [ImpersonateLoggedOnUser, OpenThreadToken]
pitfalls:
  - "Even if you call it without having impersonated, it still returns TRUE — no error. So it can be called safely in cleanup."
  - "Be especially careful with a thread pool — if you do not RevertToSelf before putting the thread back in the pool, the next task will run as a different user."
keywords: [revert, impersonation, RevertToSelf]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL RevertToSelf(void);
```

## Parameters

No parameters. It removes the current thread's impersonation token.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | Succeeded — using your own token again |
| `FALSE` | `0x0` | Failed |

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Token** | A bundle of a user's identity + privileges. It decides who you are running as |

## Return value

`TRUE` on success. It almost never fails. Even if not impersonating, it is still `TRUE`.

## Example

```c
ImpersonateLoggedOnUser(hToken);
/* ... work as the client ... */
RevertToSelf();  /* back to yourself */
```
