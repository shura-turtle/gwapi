---
title: "MsgWaitForMultipleObjects Values"
api: "MsgWaitForMultipleObjects"
slug_ref: "msgwaitformultipleobjects"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwWakeMask — main QS_* flags

| Name | Hex | Meaning |
|---|---|---|
| `QS_KEY` | `0x0001` | Keyboard messages |
| `QS_MOUSEMOVE` | `0x0002` | Mouse-move messages |
| `QS_MOUSEBUTTON` | `0x0004` | Mouse-button messages |
| `QS_POSTMESSAGE` | `0x0008` | Posted messages |
| `QS_TIMER` | `0x0010` | Timer messages |
| `QS_PAINT` | `0x0020` | Paint messages |
| `QS_ALLINPUT` | `0x04FF` | All message types |

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0 + i` | Handle number i is signaled |
| `WAIT_OBJECT_0 + nCount` | `—` | A message arrived |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | Timed out |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | Failed — check GetLastError() |
