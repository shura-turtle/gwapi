---
title: "CallNamedPipeW Values"
api: "CallNamedPipeW"
slug_ref: "callnamedpipew"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwOpenMode — PIPE_ACCESS_* and flags

| Name | Hex | Meaning |
|---|---|---|
| `PIPE_ACCESS_INBOUND` | `0x00000001` | Data flows from client to server (read only) |
| `PIPE_ACCESS_OUTBOUND` | `0x00000002` | Data flows from server to client (write only) |
| `PIPE_ACCESS_DUPLEX` | `0x00000003` | Read/write in both directions |
| `FILE_FLAG_FIRST_PIPE_INSTANCE` | `0x00080000` | Must be the first instance |
| `FILE_FLAG_WRITE_THROUGH` | `0x80000000` | Write-through mode |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Async I/O |
| `WRITE_DAC` | `0x00040000` | Permission to change the access control list |
| `WRITE_OWNER` | `0x00080000` | Permission to change the owner |
| `ACCESS_SYSTEM_SECURITY` | `0x01000000` | Permission to read/write the SACL |

## dwPipeMode — PIPE_TYPE_* / PIPE_READMODE_* / PIPE_WAIT

| Name | Hex | Meaning |
|---|---|---|
| `PIPE_TYPE_BYTE` | `0x00000000` | Byte stream type |
| `PIPE_TYPE_MESSAGE` | `0x00000004` | Message type |
| `PIPE_READMODE_BYTE` | `0x00000000` | Read in byte mode |
| `PIPE_READMODE_MESSAGE` | `0x00000002` | Read in message mode |
| `PIPE_WAIT` | `0x00000000` | Wait if there is no data |
| `PIPE_NOWAIT` | `0x00000001` | Return immediately without waiting |
| `PIPE_ACCEPT_REMOTE_CLIENTS` | `0x00000000` | Accept remote clients |
| `PIPE_REJECT_REMOTE_CLIENTS` | `0x00000008` | Do not accept remote clients (security) |

## nMaxInstances value

| Name | Hex | Meaning |
|---|---|---|
| `PIPE_UNLIMITED_INSTANCES` | `0xFF (255)` | Unlimited instances (up to the system limit) |
