---
title: "What is Pointer / Buffer"
description: "A pointer is a value that stores a memory address — not the data itself, but a pointer to where the data is. A buffer is memory set aside in advance to hold data temporarily."
---

**A pointer is a value that stores a memory address.** It's not the data itself — it points to where the data is. A buffer is a piece of memory taken in advance to hold data temporarily.

## Think of it this way

Like a sheet of paper with a home address written on it — the paper isn't the house; you only reach the house by following the address. A buffer is a rented room where you set things down for a while.

## The key points

| Item | Meaning |
|---|---|
| LPVOID | An address whose type isn't specified |
| NULL | Points at nothing (0) |
| Buffer size | The size of the room — write past it and things break |
| Out parameter | A place the API will write its answer into |

## Things to know

- Writing more than the buffer's size crashes the program (buffer overflow) — always state the size.
- Touching a NULL pointer crashes — check before you use it.
- Most APIs ask for "a buffer and its size" as a pair — ReadFile, for example.

## Related APIs

[ReadFile](/gwapi/en/api/readfile/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/)
