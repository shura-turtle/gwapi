---
title: "What is Memory / Virtual Memory"
description: "Memory (RAM) is where data lives while a program runs. Virtual memory makes each process think it owns a huge space of its own."
---

**Memory (RAM) is where data lives while a program runs.** Virtual memory is the system where Windows makes each process think "you own a huge space of your own" — while managing the real RAM behind the scenes.

## Think of it this way

Like hotel room numbers — the address a process sees is the room number (the virtual address), and the hotel knows where the real room actually is. The same room number in a different hotel (process) is a different real room.

## Key points

| Item | Meaning |
|---|---|
| Virtual address | The address as the process sees it |
| Physical RAM | The actual memory chips |
| Page | Memory managed in 4 KB chunks |
| PAGE_READWRITE | Memory with read + write permission |
| PAGE_EXECUTE | Memory with permission to run code |

## Good to know

- An address only has meaning in one process — you cannot hand an address to another process.
- Use VirtualAlloc to request memory, and VirtualProtect to change its permissions.
- Windows can move unused pages to disk (the pagefile) — that is why you can use more than the RAM you have.

## Related APIs

[VirtualAlloc](/gwapi/en/api/virtualalloc/) · [VirtualProtect](/gwapi/en/api/virtualprotect/) · [OpenProcess](/gwapi/en/api/openprocess/)
