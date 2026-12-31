---
title: "What is a Socket"
description: "A socket is a network endpoint: open, connect, send, receive."
---

**A socket is an endpoint for network communication**: open, connect, send, recv.

| Item | Meaning |
|---|---|
| IP address | The computer's address |
| Port | Which program the data goes to |
| TCP | Guaranteed delivery |
| UDP | Fast, delivery not guaranteed |

- A socket is not a handle — close with closesocket.
- Call WSAStartup first (starts Winsock).
- Server side: listen, then accept.

## Related APIs

[socket](/gwapi/en/api/socket/) · [connect](/gwapi/en/api/connect/) · [send](/gwapi/en/api/send/) · [recv](/gwapi/en/api/recv/)
