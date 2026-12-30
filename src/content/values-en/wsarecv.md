---
title: "WSARecv Values"
api: "WSARecv"
slug_ref: "wsarecv"
---

All the values used on this page are collected here — no need to look elsewhere.

## flags — MSG_* flags (complete)

| Name | Hex | Meaning |
|---|---|---|
| `MSG_OOB` | `0x1 (1)` | Out-of-band (urgent) data |
| `MSG_PEEK` | `0x2 (2)` | Just look without removing from the queue (recv) |
| `MSG_DONTROUTE` | `0x4 (4)` | Send directly without routing (send) |
| `MSG_WAITALL` | `0x8 (8)` | Return only when the buffer is full (recv, stream socket) |
| `MSG_PUSH_IMMEDIATE` | `0x20 (32)` | Send immediately (send) |
| `MSG_PARTIAL` | `0x8000 (32768)` | Only part of the data (WSA) |
| `MSG_INTERRUPT` | `0x10 (16)` | Interrupt (WSA) |
| `MSG_MAXIOVLEN` | `0x10 (16)` | Maximum IO vectors |
