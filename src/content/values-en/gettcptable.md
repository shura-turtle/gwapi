---
title: "GetTcpTable Values"
api: "GetTcpTable"
slug_ref: "gettcptable"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwState — MIB_TCP_STATE_*

| Name | Hex | Meaning |
|---|---|---|
| `MIB_TCP_STATE_CLOSED` | `1` | No connection |
| `MIB_TCP_STATE_LISTEN` | `2` | Waiting for an incoming connection (server port) |
| `MIB_TCP_STATE_SYN_SENT` | `3` | SYN sent to connect |
| `MIB_TCP_STATE_SYN_RCVD` | `4` | SYN received, waiting for the reply |
| `MIB_TCP_STATE_ESTAB` | `5` | Connected — data is flowing |
| `MIB_TCP_STATE_FIN_WAIT1` | `6` | Starting to close |
| `MIB_TCP_STATE_FIN_WAIT2` | `7` | Waiting for the other side to close |
| `MIB_TCP_STATE_CLOSE_WAIT` | `8` | Other side closed, this side still has to close |
| `MIB_TCP_STATE_CLOSING` | `9` | Both sides are closing |
| `MIB_TCP_STATE_LAST_ACK` | `10` | Waiting for the final ACK |
| `MIB_TCP_STATE_TIME_WAIT` | `11` | Waiting a while after closing |
| `MIB_TCP_STATE_DELETE_TCB` | `12` | The connection is about to be deleted |

## MIB_TCPROW fields

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Number of connections |
| `dwState` | `DWORD` | The state value above |
| `dwLocalAddr` | `DWORD` | Local IPv4 address (network byte order) |
| `dwLocalPort` | `DWORD` | Local port — low 2 bytes, convert with ntohs |
| `dwRemoteAddr` | `DWORD` | Remote IPv4 address |
| `dwRemotePort` | `DWORD` | Remote port — convert with ntohs |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer too small — pdwSize holds the size needed |
