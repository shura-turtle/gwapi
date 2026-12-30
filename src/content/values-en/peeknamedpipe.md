---
title: "PeekNamedPipe values"
api: "PeekNamedPipe"
slug_ref: "peeknamedpipe"
---

All the values used on this page are collected here — no need to look anywhere else.

## Pipe flag values

| Name | Hex | Meaning |
|---|---|---|
| `PIPE_CLIENT_END` | `0x00000000` | Client end |
| `PIPE_SERVER_END` | `0x00000001` | Server end |
| `PIPE_TYPE_BYTE` | `0x00000000` | Byte-stream form |
| `PIPE_TYPE_MESSAGE` | `0x00000004` | Form that separates messages one at a time |
| `PIPE_READMODE_BYTE` | `0x00000000` | Read in byte form |
| `PIPE_READMODE_MESSAGE` | `0x00000002` | Read in message form |
| `PIPE_WAIT` | `0x00000000` | Wait if there is no data |
| `PIPE_NOWAIT` | `0x00000001` | Return immediately without waiting |
| `PIPE_REJECT_REMOTE_CLIENTS` | `0x00000008` | Do not accept remote clients |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer too small, so some remains |
| `ERROR_BROKEN_PIPE` | `0x6D (109)` | The other side closed the pipe |
