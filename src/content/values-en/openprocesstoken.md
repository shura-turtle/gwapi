---
title: "OpenProcessToken values"
api: "OpenProcessToken"
slug_ref: "openprocesstoken"
---

All the values used on this page are collected here — no need to look anywhere else.

## DesiredAccess — all TOKEN_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Permission to assign it as the primary token for a process |
| `TOKEN_DUPLICATE` | `0x0002` | Permission to duplicate the token |
| `TOKEN_IMPERSONATE` | `0x0004` | Permission to impersonate |
| `TOKEN_QUERY` | `0x0008` | Permission to query token information |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Permission to query the token source |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Permission to enable/disable privileges |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Permission to change groups |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Permission to change the default owner/DACL |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Permission to change the session ID |
| `TOKEN_ALL_ACCESS` | `0xF01FF` | All permissions |
| `TOKEN_READ` | `0x20008` | READ_CONTROL \| TOKEN_QUERY |
| `TOKEN_WRITE` | `0x200E0` | READ_CONTROL \| ADJUST_PRIVILEGES \| ADJUST_GROUPS \| ADJUST_DEFAULT |
| `TOKEN_EXECUTE` | `0x20000` | READ_CONTROL only |
