---
title: "GetNamedPipeInfo values"
api: "GetNamedPipeInfo"
slug_ref: "getnamedpipeinfo"
---

All the values used on this page are collected here — no need to look elsewhere.

## Pipe flag values

| Name | Hex | Meaning |
|---|---|---|
| `PIPE_CLIENT_END` | `0x00000000` | Client end |
| `PIPE_SERVER_END` | `0x00000001` | Server end |
| `PIPE_TYPE_BYTE` | `0x00000000` | Byte stream mode |
| `PIPE_TYPE_MESSAGE` | `0x00000004` | Mode that separates individual messages |
| `PIPE_READMODE_BYTE` | `0x00000000` | Read in byte mode |
| `PIPE_READMODE_MESSAGE` | `0x00000002` | Read in message mode |
| `PIPE_WAIT` | `0x00000000` | Wait if there is no data |
| `PIPE_NOWAIT` | `0x00000001` | Return immediately without waiting |
| `PIPE_REJECT_REMOTE_CLIENTS` | `0x00000008` | Do not accept remote clients |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer too small, more remains |
| `ERROR_BROKEN_PIPE` | `0x6D (109)` | The other end closed the pipe |
