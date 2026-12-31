---
title: "What is Pointer / Buffer"
description: "A pointer stores a memory address, not the data. A buffer is memory set aside to hold data."
---

**A pointer stores a memory address** — not the data, where the data is. A **buffer** is memory set aside to hold data temporarily.

| Item | Meaning |
|---|---|
| LPVOID | Address, type unspecified |
| NULL | Points at nothing (0) |
| Buffer size | Capacity — write past it and things break |
| Out parameter | Place the API writes its answer into |

- Writing past buffer size = buffer overflow crash. Always state the size.
- Touching a NULL pointer crashes — check first.
- Most APIs take "buffer + size" as a pair, e.g. ReadFile.

## Related APIs

[ReadFile](/gwapi/en/api/readfile/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/)
