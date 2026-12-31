---
title: "WTSSendMessageW Values"
api: "WTSSendMessageW"
slug_ref: "wtssendmessagew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Style — MB_* (can be combined)

| Name | Hex | Meaning |
|---|---|---|
| `MB_OK` | `0x00000000` | OK button only |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_ABORTRETRYIGNORE` | `0x00000002` | Abort + Retry + Ignore |
| `MB_YESNOCANCEL` | `0x00000003` | Yes + No + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_RETRYCANCEL` | `0x00000005` | Retry + Cancel |
| `MB_ICONERROR` | `0x00000010` | Red error icon |
| `MB_ICONQUESTION` | `0x00000020` | Question icon |
| `MB_ICONWARNING` | `0x00000030` | Yellow warning icon |
| `MB_ICONINFORMATION` | `0x00000040` | Information icon |

## pResponse answers

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK was clicked |
| `IDCANCEL` | `2` | Cancel was clicked |
| `IDABORT` | `3` | Abort was clicked |
| `IDRETRY` | `4` | Retry was clicked |
| `IDIGNORE` | `5` | Ignore was clicked |
| `IDYES` | `6` | Yes was clicked |
| `IDNO` | `7` | No was clicked |
| `IDTIMEOUT` | `32000` | Timeout ran out, nobody clicked |
| `IDASYNC` | `32001` | Returned without waiting because bWait=FALSE |
