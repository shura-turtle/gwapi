---
title: "WTSQueryUserToken Values"
api: "WTSQueryUserToken"
slug_ref: "wtsqueryusertoken"
---

All the values used on this page are collected here — no need to look elsewhere.

## Special session values

| Name | Hex | Meaning |
|---|---|---|
| Session `0` | `0x00000000` | The services' session. No user logon, so no token |
| `WTS_CURRENT_SESSION` | `0xFFFFFFFF` (-1) | The current session (used in some WTS APIs) |

## Required privilege and common errors

| Name | Hex | Meaning |
|---|---|---|
| `SE_TCB_NAME` (SeTcbPrivilege) | — | The “Act as part of the operating system” right. LocalSystem normally has it |
| `ERROR_PRIVILEGE_NOT_HELD` | `1314` (`0x522`) | No SeTcbPrivilege / not LocalSystem |
| `ERROR_NO_TOKEN` | `1008` (`0x3F0`) | No user logged on in that session |
| `ERROR_ACCESS_DENIED` | `5` (`0x5`) | Not enough permission |

## Access included in the returned token (normal)

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Permission to query token information |
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token (for DuplicateTokenEx) |
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Permission to assign this token to a new process (for CreateProcessAsUserW) |
