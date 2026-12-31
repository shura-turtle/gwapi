---
name: LocalAlloc
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Like GlobalAlloc, a memory allocation method from a bygone era. HeapAlloc has replaced it now.
why_use: >-
  You will see it when reading old code. There is no reason to use it in new code — use HeapAlloc.
related: [HeapAlloc, GlobalAlloc]
pitfalls:
  - "With LMEM_MOVEABLE you need LocalLock. Release it with LocalFree."
keywords: [local, alloc, legacy, hlocal]
last_updated: "2026-12-30"
---

## Prototype

```c
HLOCAL LocalAlloc(
  UINT   uFlags,
  SIZE_T uBytes
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| uFlags | <span class="sal sal-in">[in]</span> | `LMEM_FIXED` / `LMEM_MOVEABLE` / `LMEM_ZEROINIT` |
| uBytes | <span class="sal sal-in">[in]</span> | Size (bytes) |

## Values

**[uFlags (LMEM_*) Values →](/gwapi/en/api/localalloc/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SIZE_T` | Integer for memory sizes. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `UINT` | 32-bit unsigned integer |

## Return value

An HLOCAL handle; NULL + GetLastError() on failure.

## Example

```c
HLOCAL h = LocalAlloc(LPTR, 256);   /* LPTR = fixed + zero */
LocalFree(h);
```
