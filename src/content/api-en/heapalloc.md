---
name: HeapAlloc
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Allocates a block of memory from a heap. Close to how malloc works underneath.
why_use: >-
  For allocating many small pieces of data. VirtualAlloc works in whole pages and is too big, so small allocations use the heap.
related: [HeapFree, HeapCreate, GetProcessHeap]
pitfalls:
  - "Without HEAP_ZERO_MEMORY, the memory contains garbage values — do not assume it is zero."
  - "Release an allocated block only with HeapFree; do not mix it with free()."
keywords: [heap, alloc, malloc, memory]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID HeapAlloc(
  HANDLE hHeap,
  DWORD  dwFlags,
  SIZE_T dwBytes
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hHeap | <span class="sal sal-in">[in]</span> | Handle to the heap — normally `GetProcessHeap()` |
| dwFlags | <span class="sal sal-in">[in]</span> | `HEAP_ZERO_MEMORY` = fill with zeros. 0 = give it as-is |
| dwBytes | <span class="sal sal-in">[in]</span> | The size you want (bytes) |

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/en/api/heapalloc/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `SIZE_T` | Integer for memory sizes. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| **Flags** | Options switched on/off one bit at a time. Combine them with `|` (OR), e.g. `GENERIC_READ | GENERIC_WRITE` |

## Return value

On success, the block address; NULL on failure. With the `HEAP_GENERATE_EXCEPTIONS` flag, failure raises an exception instead.

## Example

```c
char *buf = HeapAlloc(GetProcessHeap(), HEAP_ZERO_MEMORY, 512);
if (!buf) return 1;
/* ... use it ... */
HeapFree(GetProcessHeap(), 0, buf);
```
