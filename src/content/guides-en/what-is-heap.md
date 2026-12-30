---
title: "What is Heap"
description: "The heap is a big warehouse where a program can request as much memory as it needs, when it needs it — and must give it back itself."
---

**The heap is a big warehouse where a program can request as much memory as it needs, when it needs it.** Unlike the stack, it is not automatic — you ask for it yourself, and you give it back yourself.

## The warehouse analogy

Like renting space in a warehouse — ask for "100 bytes" and you get back the address (a pointer) of a space. When you are done, you have to say "I'm giving it back". If you don't, the space stays occupied.

## How it differs from the stack

|  | Stack | Heap |
|---|---|---|
| Who manages it | Automatic (function call / return) | You request and return it yourself |
| Size | ~1 MB, small | Can be gigabytes |
| Speed | Very fast | Somewhat slower |
| Lifetime | Gone when the function returns | Stays until you give it back |

## How you request it

| Method | Meaning |
|---|---|
| malloc / new | The C/C++ way — underneath, it uses the heap |
| HeapAlloc | Requesting directly from the Windows heap |
| VirtualAlloc | Skipping the heap and requesting whole pages from Windows — for large spaces |

## What a memory leak is

Requesting memory and never giving it back is called a **leak**. If it leaks little by little, the longer the program runs, the more memory it uses up, until it finally crashes.

## What fragmentation is

After many requests and returns, small holes end up scattered all over the warehouse. The total free space may be large, but when you ask for one big block, you can't get it.

## Good to know

- Requests and returns must come in pairs — malloc with free, HeapAlloc with HeapFree, VirtualAlloc with VirtualFree.
- Continuing to use space you already gave back (use-after-free) causes a crash or a security bug.
- Giving the same space back twice (double free) also crashes.

## Related APIs

[HeapAlloc](/gwapi/en/api/heapalloc/) · [GetProcessHeap](/gwapi/en/api/getprocessheap/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/) · [What is Stack](/gwapi/en/guides/what-is-stack/)
