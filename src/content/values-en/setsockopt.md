---
title: "setsockopt values"
api: "setsockopt"
slug_ref: "setsockopt"
---

All the values used on this page are collected here — no need to look elsewhere.

## level — which layer the option belongs to

| Name | Hex | Meaning |
|---|---|---|
| `SOL_SOCKET` | `0xFFFF (65535)` | Socket-level options (SO_*) |
| `IPPROTO_TCP` | `0x0006 (6)` | TCP-level options (TCP_*) |
| `IPPROTO_UDP` | `0x0011 (17)` | UDP level |
| `IPPROTO_IP` | `0x0000 (0)` | IPv4-level options (IP_*) |
| `IPPROTO_IPV6` | `0x0029 (41)` | IPv6-level options (IPV6_*) |

## optname (level = SOL_SOCKET) — all SO_*

| Name | Hex | Meaning |
|---|---|---|
| `SO_DEBUG` | `0x0001` | Record debug information (BOOL) |
| `SO_ACCEPTCONN` | `0x0002` | Ask whether it is listening (getsockopt only, BOOL) |
| `SO_REUSEADDR` | `0x0004` | Allow reusing an address/port that was already used (BOOL) |
| `SO_KEEPALIVE` | `0x0008` | Send keep-alive packets to check the connection (BOOL) |
| `SO_DONTROUTE` | `0x0010` | Send directly without routing (BOOL) |
| `SO_BROADCAST` | `0x0020` | Allow sending broadcast packets (BOOL) — needed for UDP |
| `SO_USELOOPBACK` | `0x0040` | Use loopback (legacy) |
| `SO_LINGER` | `0x0080` | On close, whether to wait until the data is done (linger struct) |
| `SO_OOBINLINE` | `0x0100` | Put out-of-band data into the normal data stream (BOOL) |
| `SO_DONTLINGER` | `0xFF7F` | ~SO_LINGER — do not wait on close (BOOL) |
| `SO_EXCLUSIVEADDRUSE` | `0xFFFB` | ~SO_REUSEADDR — only I will use this address (BOOL) |
| `SO_SNDBUF` | `0x1001` | Send buffer size (int, bytes) |
| `SO_RCVBUF` | `0x1002` | Receive buffer size (int, bytes) |
| `SO_SNDLOWAT` | `0x1003` | Minimum bytes that must accumulate before sending (int) |
| `SO_RCVLOWAT` | `0x1004` | Minimum bytes for receiving (int) |
| `SO_SNDTIMEO` | `0x1005` | Send timeout (int, ms) |
| `SO_RCVTIMEO` | `0x1006` | Receive timeout (int, ms) |
| `SO_ERROR` | `0x1007` | Read and clear the last error (getsockopt only) |
| `SO_TYPE` | `0x1008` | Ask the socket type (SOCK_STREAM, etc.) (getsockopt only) |
| `SO_GROUP_ID` | `0x2001` | Socket group ID (reserved) |
| `SO_GROUP_PRIORITY` | `0x2002` | Socket group priority (reserved) |
| `SO_MAX_MSG_SIZE` | `0x2003` | Maximum message size (getsockopt only) |
| `SO_PROTOCOL_INFOA` | `0x2004` | Protocol information (ANSI struct) |
| `SO_PROTOCOL_INFOW` | `0x2005` | Protocol information (Unicode struct) |
| `SO_CONDITIONAL_ACCEPT` | `0x3002` | Decide for yourself whether to accept (BOOL) |
| `SO_PAUSE_ACCEPT` | `0x3003` | Pause accepting (BOOL) |
| `SO_COMPARTMENT_ID` | `0x3004` | Network compartment ID |
| `SO_RANDOMIZE_PORT` | `0x3005` | Choose the port at random (BOOL) |
| `SO_PORT_SCALABILITY` | `0x3006` | Enable port scalability (BOOL) |
| `SO_REUSE_UNICASTPORT` | `0x3007` | Allow reusing a unicast port (BOOL) |
| `SO_REUSE_MULTICASTPORT` | `0x3008` | Allow reusing a multicast port (BOOL) |

## optname (level = IPPROTO_TCP) — all TCP_*

| Name | Hex | Meaning |
|---|---|---|
| `TCP_NODELAY` | `0x0001` | Turn off the Nagle algorithm — send data immediately without accumulating it (BOOL), for games/chat |
| `TCP_EXPEDITED_1122` | `0x0002` | Handle urgent data in the RFC 1122 style |
| `TCP_KEEPALIVE` | `0x0003` | Keep-alive check interval (int, ms) |
| `TCP_MAXSEG` | `0x0004` | Maximum segment size, MSS (int) |
| `TCP_MAXRT` | `0x0005` | Maximum retransmission time (seconds) |
| `TCP_STDURG` | `0x0006` | Use the urgent pointer in the standard style |
| `TCP_NOURG` | `0x0007` | Do not use urgent data |
| `TCP_ATMARK` | `0x0008` | Ask whether it is at the urgent mark |
| `TCP_NOSYNRETRIES` | `0x0009` | Number of SYN retransmissions |
| `TCP_TIMESTAMPS` | `0x000A` | Enable the TCP timestamp option |
| `TCP_OFFLOAD_PREFERENCE` | `0x000B` | Set the offload preference |
| `TCP_CONGESTION_ALGORITHM` | `0x000C` | Choose the congestion control algorithm |
| `TCP_DELAY_FIN_ACK` | `0x000D` | Delay the FIN ACK |
| `TCP_MAXRTMS` | `0x000E` | Retransmission time (ms) |
| `TCP_FASTOPEN` | `0x000F` | Enable TCP Fast Open (BOOL) |
| `TCP_KEEPCNT` | `0x0010` | Number of keep-alive probes |
| `TCP_KEEPINTVL` | `0x0011` | Interval between keep-alive probes (seconds) |
| `TCP_FAIL_CONNECT_ON_ICMP_ERROR` | `0x0012` | Make connect fail if an ICMP error arrives |
| `TCP_ICMP_ERROR_INFO` | `0x0013` | Read ICMP error information |
| `TCP_BSDURGENT` | `0x7000` | Handle urgent data in the BSD style |

## optname (level = IPPROTO_IP) — the main IP_*

| Name | Hex | Meaning |
|---|---|---|
| `IP_OPTIONS` | `0x01 (1)` | IP header options |
| `IP_HDRINCL` | `0x02 (2)` | Write the IP header yourself (raw socket, BOOL) |
| `IP_TOS` | `0x03 (3)` | Type of Service |
| `IP_TTL` | `0x04 (4)` | Time To Live — the number of hops a packet can pass through |
| `IP_MULTICAST_IF` | `0x09 (9)` | Network interface to send multicast on |
| `IP_MULTICAST_TTL` | `0x0A (10)` | TTL of multicast packets |
| `IP_MULTICAST_LOOP` | `0x0B (11)` | Whether to receive your own multicast back (BOOL) |
| `IP_ADD_MEMBERSHIP` | `0x0C (12)` | Join a multicast group |
| `IP_DROP_MEMBERSHIP` | `0x0D (13)` | Leave a multicast group |
| `IP_DONTFRAGMENT` | `0x0E (14)` | Do not fragment the packet (BOOL) |
| `IP_ADD_SOURCE_MEMBERSHIP` | `0x0F (15)` | Join a multicast group with a specified source |
| `IP_DROP_SOURCE_MEMBERSHIP` | `0x10 (16)` | Leave a source-specified multicast group |
| `IP_BLOCK_SOURCE` | `0x11 (17)` | Block one source |
| `IP_UNBLOCK_SOURCE` | `0x12 (18)` | Unblock a blocked source |
| `IP_PKTINFO` | `0x13 (19)` | Receive packet information (BOOL) |
| `IP_HOPLIMIT` | `0x15 (21)` | Hop limit |
| `IP_RECEIVE_BROADCAST` | `0x16 (22)` | Whether to receive broadcast (BOOL) |
| `IP_RECVIF` | `0x18 (24)` | Receive information about the incoming interface |
| `IP_RECVDSTADDR` | `0x19 (25)` | Receive the destination address it was sent to |
| `IP_IF_LIST` | `0x1C (28)` | Interface list |
| `IP_ADD_IFLIST` | `0x1D (29)` | Add to the interface list |
| `IP_DEL_IFLIST` | `0x1E (30)` | Remove from the interface list |
| `IP_UNICAST_IF` | `0x1F (31)` | Interface to send unicast on |
| `IP_RTHDR` | `0x20 (32)` | Routing header |
| `IP_GET_IFLIST` | `0x21 (33)` | Get the interface list |
| `IP_RECVRTHDR` | `0x26 (38)` | Receive the routing header |
| `IP_TCLASS` | `0x27 (39)` | Traffic class |
| `IP_RECVTCLASS` | `0x28 (40)` | Receive the traffic class |
| `IP_ORIG_ARRIVAL_IF` | `0x2F (47)` | The original incoming interface |
