---
title: "What is a Token / Privilege"
description: "A token is a process's identity card: which user it runs as and what rights it has. A privilege is one individual special right."
---

**A token is a process's identity card.** It says "which user is this process running as, and what rights does it have?" A privilege is one individual special right (for example, the right to debug).

## Think of it this way

Like an employee badge — the badge carries your name, your department, and which rooms you may enter. Every time a process wants to do something, Windows checks the badge.

## Key points

| Item | Meaning |
|---|---|
| User SID | The user's identifying number |
| Groups | The groups the user belongs to (Administrators, and so on) |
| Privilege | A special right such as SeDebugPrivilege |
| Impersonation | Temporarily acting as another user |

## Good to know

- You can inspect a process's token with OpenProcessToken.
- Full Administrators rights only come when running as admin (UAC) — there are two levels of token.
- With SeDebugPrivilege you can easily open other processes — that is what debuggers need.

## Related APIs

[OpenProcessToken](/gwapi/en/api/openprocesstoken/) · [AdjustTokenPrivileges](/gwapi/en/api/adjusttokenprivileges/) · [CreateProcessAsUserW](/gwapi/en/api/createprocessasuserw/)
