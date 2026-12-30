---
title: "SetMailslotInfo values"
api: "SetMailslotInfo"
slug_ref: "setmailslotinfo"
---

All the values used on this page are collected here — no need to look elsewhere.

## Mailslot values

| Name | Hex | Meaning |
|---|---|---|
| `MAILSLOT_WAIT_FOREVER` | `0xFFFFFFFF (-1)` | Wait forever until a message arrives |
| `MAILSLOT_NO_MESSAGE` | `0xFFFFFFFF (-1)` | There is no next message (in GetMailslotInfo) |
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Creation failed |
| `GENERIC_WRITE` | `0x40000000` | The access the sender uses in CreateFileW |
| `FILE_SHARE_READ` | `0x00000001` | For the sender to open it shared |
| `OPEN_EXISTING` | `0x00000003 (3)` | Open an existing mailslot |

Name format: `\\.\mailslot\name` (local); `\\*\mailslot\name` broadcasts within the domain.

| Error | Hex | Meaning |
|---|---|---|
| `ERROR_SEM_TIMEOUT` | `0x79 (121)` | The timeout expired, no message arrived |
