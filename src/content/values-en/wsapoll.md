---
title: "WSAPoll Values"
api: "WSAPoll"
slug_ref: "wsapoll"
---

All the values used on this page are collected here — no need to look elsewhere.

## events / revents — POLL* flags (complete)

| Name | Hex | Meaning |
|---|---|---|
| `POLLRDNORM` | `0x0100` | Normal data ready to read |
| `POLLRDBAND` | `0x0200` | Priority data ready to read |
| `POLLIN` | `0x0300` | POLLRDNORM \| POLLRDBAND |
| `POLLPRI` | `0x0400` | Urgent data present |
| `POLLWRNORM` | `0x0010` | Ready to write |
| `POLLOUT` | `0x0010` | Same as POLLWRNORM |
| `POLLWRBAND` | `0x0020` | Priority data can be written |
| `POLLERR` | `0x0001` | An error has occurred |
| `POLLHUP` | `0x0002` | The other side has closed |
| `POLLNVAL` | `0x0004` | Invalid socket |
