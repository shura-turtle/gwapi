---
title: "GetProcessHeap values"
api: "GetProcessHeap"
slug_ref: "getprocessheap"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — all HEAP_* flags

| Name | Hex | Meaning |
|---|---|---|
| `HEAP_NO_SERIALIZE` | `0x00000001` | No locking — only use from a single thread, faster |
| `HEAP_GROWABLE` | `0x00000002` | Heap can grow (HeapCreate) |
| `HEAP_GENERATE_EXCEPTIONS` | `0x00000004` | Raise an exception instead of NULL on failure |
| `HEAP_ZERO_MEMORY` | `0x00000008` | Fill the returned memory with 0 |
| `HEAP_REALLOC_IN_PLACE_ONLY` | `0x00000010` | Realloc only if it can grow without moving |
| `HEAP_TAIL_CHECKING_ENABLED` | `0x00000020` | Add checks at the end (debug) |
| `HEAP_FREE_CHECKING_ENABLED` | `0x00000040` | Check on free (debug) |
| `HEAP_DISABLE_COALESCE_ON_FREE` | `0x00000080` | Do not merge free space on free |
| `HEAP_CREATE_ALIGN_16` | `0x00010000` | Align to 16 bytes |
| `HEAP_CREATE_ENABLE_TRACING` | `0x00020000` | Enable tracing |
| `HEAP_CREATE_ENABLE_EXECUTE` | `0x00040000` | Allow executing heap memory (bypasses DEP) |
