---
name: WSABUF
header: winsock2.h
summary: >-
  One buffer (pointer + length) for Winsock overlapped I/O.
related: [WSASend, WSARecv, WSASendTo, WSARecvFrom]
last_updated: "2026-12-31"
---

WSASend/WSARecv take an array of WSABUFs — scatter-gather I/O, e.g. sending header and body in one call without copying.

## Definition

```c
typedef struct _WSABUF {
  ULONG len;
  CHAR *buf;
} WSABUF;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `len` | ULONG | Buffer length in bytes |
| `buf` | CHAR* | Pointer to the data |

## Pitfalls

- Do not free or modify buf until the overlapped operation completes.
- For WSARecv, len is capacity — the completion reports bytes actually received.
