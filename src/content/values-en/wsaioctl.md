---
title: "WSAIoctl Values"
api: "WSAIoctl"
slug_ref: "wsaioctl"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwIoControlCode — the main SIO_* / FION* codes

| Name | Hex | Meaning |
|---|---|---|
| `FIONREAD` | `0x4004667F` | Ask how many bytes are ready to read |
| `FIONBIO` | `0x8004667E` | Turn non-blocking mode on/off |
| `FIOASYNC` | `0x8004667D` | Async mode |
| `SIO_ASSOCIATE_HANDLE` | `0x98000001` | Associate with a handle |
| `SIO_ENABLE_CIRCULAR_QUEUEING` | `0x28000002` | Enable circular queueing |
| `SIO_FIND_ROUTE` | `0x48000003` | Find a route |
| `SIO_FLUSH` | `0x28000004` | Flush the buffer |
| `SIO_GET_BROADCAST_ADDRESS` | `0x48000005` | Get the broadcast address |
| `SIO_GET_EXTENSION_FUNCTION_POINTER` | `0xC8000006` | Get an extension function pointer (AcceptEx, etc.) |
| `SIO_GET_QOS` | `0xC8000007` | Get QoS |
| `SIO_GET_GROUP_QOS` | `0xC8000008` | Get group QoS |
| `SIO_MULTIPOINT_LOOPBACK` | `0x98000009` | Multipoint loopback |
| `SIO_MULTICAST_SCOPE` | `0x9800000A` | Multicast scope |
| `SIO_SET_QOS` | `0x8800000B` | Set QoS |
| `SIO_SET_GROUP_QOS` | `0x8800000C` | Set group QoS |
| `SIO_TRANSLATE_HANDLE` | `0xC800000D` | Translate a handle |
| `SIO_ROUTING_INTERFACE_QUERY` | `0xC8000014` | Query the routing interface |
| `SIO_ROUTING_INTERFACE_CHANGE` | `0x88000015` | Notify when the routing interface changes |
| `SIO_ADDRESS_LIST_QUERY` | `0x48000016` | Query the address list |
| `SIO_ADDRESS_LIST_CHANGE` | `0x28000017` | Notify when the address list changes |
| `SIO_QUERY_TARGET_PNP_HANDLE` | `0x48000018` | Query the PnP handle |
| `SIO_QUERY_WFP_ALE_ENDPOINT_HANDLE` | `0x48000019` | Query the WFP endpoint handle |
| `SIO_RCVALL` | `0x98000001` | Receive all packets (sniffer) — pass an RCVALL_* value |
| `RCVALL_OFF` | `0x0 (0)` | Turn receive-all off |
| `RCVALL_ON` | `0x1 (1)` | Receive all IP packets |
| `RCVALL_SOCKETLEVELONLY` | `0x2 (2)` | Socket-level packets only |
| `RCVALL_IPLEVEL` | `0x3 (3)` | All IP level |
