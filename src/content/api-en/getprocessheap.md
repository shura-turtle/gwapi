---
name: GetProcessHeap
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Gets your process's default heap handle.
why_use: >-
  You need a heap handle to use HeapAlloc/HeapFree. If you haven't created your own heap, everyone just uses this default heap.
related: [HeapAlloc, HeapCreate]
pitfalls:
  - "The default heap can't be destroyed with HeapDestroy — the process owns it."
keywords: [heap, default, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetProcessHeap();
```

## Parameters

No parameters.

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/en/api/getprocessheap/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I'll use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |

## Return value

The default heap handle. It rarely fails; on failure, NULL + GetLastError().

## Example

```c
HANDLE heap = GetProcessHeap();
void *p = HeapAlloc(heap, HEAP_ZERO_MEMORY, 128);
HeapFree(heap, 0, p);
```
