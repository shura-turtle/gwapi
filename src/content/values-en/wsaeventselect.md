---
title: "WSAEventSelect Values"
api: "WSAEventSelect"
slug_ref: "wsaeventselect"
---

All the values used on this page are collected here — no need to look elsewhere.

## lNetworkEvents — FD_* flags (complete)

| Name | Hex | Meaning |
|---|---|---|
| `FD_READ` | `0x00000001` | Data ready to read |
| `FD_WRITE` | `0x00000002` | Ready to write |
| `FD_OOB` | `0x00000004` | Out-of-band data present |
| `FD_ACCEPT` | `0x00000008` | A new connection can be accepted |
| `FD_CONNECT` | `0x00000010` | Connect has completed |
| `FD_CLOSE` | `0x00000020` | The other side has closed |
| `FD_QOS` | `0x00000040` | QoS has changed |
| `FD_GROUP_QOS` | `0x00000080` | Group QoS has changed |
| `FD_ROUTING_INTERFACE_CHANGE` | `0x00000100` | Routing interface has changed |
| `FD_ADDRESS_LIST_CHANGE` | `0x00000200` | Address list has changed |
| `FD_ALL_EVENTS` | `0x000003FF` | All of the above |
| `FD_ALL_TYPES` | `0x0000000A` | All event types |
