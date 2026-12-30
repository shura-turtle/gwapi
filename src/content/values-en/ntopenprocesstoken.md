---
title: "NtOpenProcessToken values"
api: "NtOpenProcessToken"
slug_ref: "ntopenprocesstoken"
---

All the values used on this page are collected here — no need to look elsewhere.

## DesiredAccess — TOKEN_* access

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_ASSIGN_PRIMARY` | `0x0001` | Assign as a primary token |
| `TOKEN_DUPLICATE` | `0x0002` | Duplicate it |
| `TOKEN_IMPERSONATE` | `0x0004` | Impersonate |
| `TOKEN_QUERY` | `0x0008` | Query it |
| `TOKEN_QUERY_SOURCE` | `0x0010` | Query the source |
| `TOKEN_ADJUST_PRIVILEGES` | `0x0020` | Adjust privileges |
| `TOKEN_ADJUST_GROUPS` | `0x0040` | Adjust groups |
| `TOKEN_ADJUST_DEFAULT` | `0x0080` | Adjust defaults |
| `TOKEN_ADJUST_SESSIONID` | `0x0100` | Adjust the session ID |
| `TOKEN_ALL_ACCESS` | `0x000F01FF` | All |
