---
title: "What is Heap"
description: "Request memory when needed, return it yourself. Not automatic like the stack."
---

**The heap: request as much memory as needed, when needed — and return it yourself.** Not automatic like the stack.

|  | Stack | Heap |
|---|---|---|
| Managed by | Automatic (call/return) | You request and return |
| Size | ~1 MB | Can be gigabytes |
| Speed | Very fast | Slower |
| Lifetime | Until function returns | Until you return it |

| Method | Meaning |
|---|---|
| malloc / new | C/C++ way, heap underneath |
| HeapAlloc | Directly from the Windows heap |
| VirtualAlloc | Whole pages from Windows, for large spaces |

**Leak:** requesting and never returning. Memory use grows until crash.

**Fragmentation:** many request/return cycles leave scattered small holes; total free space is large but no single big block fits.

- Pair them: malloc/free, HeapAlloc/HeapFree, VirtualAlloc/VirtualFree.
- Use-after-free = crash or security bug.
- Double free also crashes.

## Related APIs

[HeapAlloc](/gwapi/en/api/heapalloc/) · [GetProcessHeap](/gwapi/en/api/getprocessheap/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/) · [What is Stack](/gwapi/en/guides/what-is-stack/)
