---
title: "PeekMessageW values"
api: "PeekMessageW"
slug_ref: "peekmessagew"
---

All the values used on this page are collected here — no need to look anywhere else.

## wRemoveMsg — all PM_* flags

| Name | Hex | Meaning |
|---|---|---|
| `PM_NOREMOVE` | `0x0000` | Leave the message in the queue (just peek) |
| `PM_REMOVE` | `0x0001` | Remove the message from the queue |
| `PM_NOYIELD` | `0x0002` | Do not yield to other threads |
| `PM_QS_INPUT` | `0x0004` | Input messages only |
| `PM_QS_PAINT` | `0x0008` | Paint messages only |
| `PM_QS_POSTMESSAGE` | `0x0010` | Posted messages only |
| `PM_QS_SENDMESSAGE` | `0x0020` | Sent messages only |
