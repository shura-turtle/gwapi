---
name: HeapFree
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Returns a block allocated with HeapAlloc back to the heap.
why_use: >-
  Allocated memory must be released to avoid memory leaks and heap corruption.
related: [HeapAlloc, HeapCreate]
pitfalls:
  - "Freeing an already-freed block (double free) and using it after freeing (use-after-free) cause heap corruption — among the worst bugs."
keywords: [heap, free, release]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL HeapFree(
  HANDLE                 hHeap,
  DWORD                  dwFlags,
  _Frees_ptr_opt_ LPVOID lpMem
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hHeap | <span class="sal sal-in">[in]</span> | Handle to the heap the block was allocated from |
| dwFlags | <span class="sal sal-in">[in]</span> | Normally 0 |
| lpMem | <span class="sal sal-in">[in]</span> | Address of the block to free |

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/en/api/heapfree/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |

## Return value

TRUE / FALSE. FALSE can mean the heap is corrupted.

## Example

```c
HeapFree(GetProcessHeap(), 0, buf);
buf = NULL;   /* set to NULL so it is not reused by mistake */
```
