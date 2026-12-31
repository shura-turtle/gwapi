---
title: "What is Memory / Virtual Memory"
description: "RAM holds data while a program runs. Virtual memory gives each process its own huge space."
---

**Memory (RAM) holds data while a program runs.** Virtual memory makes each process think it owns a huge space; Windows manages real RAM behind it.

| Item | Meaning |
|---|---|
| Virtual address | Address as the process sees it |
| Physical RAM | Actual memory chips |
| Page | Memory managed in 4 KB chunks |
| PAGE_READWRITE | Read + write permission |
| PAGE_EXECUTE | Permission to run code |

- An address means something only in its own process.
- VirtualAlloc requests memory; VirtualProtect changes permissions.
- Unused pages can go to disk (pagefile) — usable memory can exceed RAM.

## Related APIs

[VirtualAlloc](/gwapi/en/api/virtualalloc/) · [VirtualProtect](/gwapi/en/api/virtualprotect/) · [OpenProcess](/gwapi/en/api/openprocess/)
