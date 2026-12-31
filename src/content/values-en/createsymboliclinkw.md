---
title: "CreateSymbolicLinkW Values"
api: "CreateSymbolicLinkW"
slug_ref: "createsymboliclinkw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — SYMBOLIC_LINK_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Link to a file |
| `SYMBOLIC_LINK_FLAG_DIRECTORY` | `0x00000001` | Link to a directory |
| `SYMBOLIC_LINK_FLAG_ALLOW_UNPRIVILEGED_CREATE` | `0x00000002` | Allow creation without admin in Developer Mode |

## Common errors

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_PRIVILEGE_NOT_HELD` | `0x522 (1314)` | Privilege not held |
| `ERROR_ALREADY_EXISTS` | `0xB7 (183)` | Link name already exists |
