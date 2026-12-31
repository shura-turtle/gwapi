---
title: "GetExtendedTcpTable Values"
api: "GetExtendedTcpTable"
slug_ref: "getextendedtcptable"
---

All the values used on this page are collected here — no need to look elsewhere.

## TableClass — TCP_TABLE_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `TCP_TABLE_BASIC_LISTENER` | `0` | Listening only, no PID (MIB_TCPROW) |
| `TCP_TABLE_BASIC_CONNECTIONS` | `1` | Connections only, no PID |
| `TCP_TABLE_BASIC_ALL` | `2` | All, no PID |
| `TCP_TABLE_OWNER_PID_LISTENER` | `3` | Listening only + PID — commonly used |
| `TCP_TABLE_OWNER_PID_CONNECTIONS` | `4` | Connections only + PID |
| `TCP_TABLE_OWNER_PID_ALL` | `5` | All + PID — the netstat -ano form |
| `TCP_TABLE_OWNER_MODULE_LISTENER` | `6` | Listening + module details (needs admin) |
| `TCP_TABLE_OWNER_MODULE_CONNECTIONS` | `7` | Connections + module details |
| `TCP_TABLE_OWNER_MODULE_ALL` | `8` | All + module details |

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

## MIB_TCPROW_OWNER_PID fields (IPv4)

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Number of rows |
| `dwState` | `DWORD` | The state value above |
| `dwLocalAddr / dwLocalPort` | `DWORD` | Local IP and port (convert port with ntohs) |
| `dwRemoteAddr / dwRemotePort` | `DWORD` | Remote IP and port |
| `dwOwningPid` | `DWORD` | Owning process's PID |
| `AF_INET / AF_INET6` | `2 / 23` | ulAf values |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer too small — pdwSize holds the size needed |
