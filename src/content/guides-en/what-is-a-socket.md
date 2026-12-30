---
title: "What is a Socket"
description: "A socket is an endpoint you open for network communication: open it, connect, send, and receive data with another computer."
---

**A socket is an endpoint you open for network communication.** To send and receive data with another computer, you open a socket, connect, send, and receive (recv).

## Think of it this way

Like a phone line — opening a socket is picking up the phone, connect is dialing the number, send/recv is talking, and closesocket is hanging up.

## Key points

| Item | Meaning |
|---|---|
| IP address | The computer's address |
| Port | The number that says which program the data goes to |
| TCP | The method that makes sure data arrives |
| UDP | The method that fires data off fast — it may or may not arrive |

## Good to know

- A socket is not a handle — close it with closesocket.
- You must call WSAStartup first (to start Winsock).
- On the server side, you listen and then accept incoming connections with accept.

## Related APIs

[socket](/gwapi/en/api/socket/) · [connect](/gwapi/en/api/connect/) · [send](/gwapi/en/api/send/) · [recv](/gwapi/en/api/recv/)
