---
name: HeapCreate
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Creates your own new heap. A heap is a memory manager you can take many small pieces from.
why_use: >-
  Use it when you want a separate heap for one kind of data, or when you need an executable heap. Normal programs just use the default heap.
related: [HeapAlloc, HeapFree, GetProcessHeap]
pitfalls:
  - "A heap created with HEAP_CREATE_ENABLE_EXECUTE is used to run shellcode, so antivirus watches it."
keywords: [heap, memory, create]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE HeapCreate(
  DWORD  flOptions,
  SIZE_T dwInitialSize,
  SIZE_T dwMaximumSize
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| flOptions | <span class="sal sal-in">[in]</span> | 0 for normal. `HEAP_CREATE_ENABLE_EXECUTE` = executable heap, `HEAP_NO_SERIALIZE` = no locking (single thread only) |
| dwInitialSize | <span class="sal sal-in">[in]</span> | Initial commit size. 0 means one page |
| dwMaximumSize | <span class="sal sal-in">[in]</span> | Maximum size. 0 means it can grow as needed |

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/en/api/heapcreate/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `SIZE_T` | Integer for memory sizes. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

On success, a heap handle; NULL + GetLastError() on failure. Destroy it with `HeapDestroy` when done.

## Example

```c
HANDLE heap = HeapCreate(0, 0, 0);
void *p = HeapAlloc(heap, 0, 256);
HeapFree(heap, 0, p);
HeapDestroy(heap);
```
