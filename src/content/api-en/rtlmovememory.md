---
name: RtlMoveMemory
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Copies a memory block from one place to another. The same as memmove — it copies correctly even if source and destination overlap.
why_use: >-
  To copy data. Use this if they might overlap; if you are sure they do not overlap, RtlCopyMemory / memcpy tends to be faster.
related: [ReadProcessMemory, HeapAlloc]
pitfalls:
  - "Giving the wrong size causes a buffer overflow and a crash / security bug — always check the size to copy."
keywords: [memory, copy, move, memmove, copy data]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlMoveMemory(
  VOID       *Destination,
  const VOID *Source,
  SIZE_T     Length
);
```

## Parameters

| Parameter | Meaning |
|---|---|
| Destination | Place to copy into |
| Source | Place to copy from |
| Length | Number of bytes |




## Terms

| Term | Explanation |
|---|---|
| `SIZE_T` | Memory size integer. 64-bit on 64-bit Windows — buffer sizes are given with this |

## Return value

None (void). A wrong address crashes — there is no checking.

## Example

```c
char dst[64];
RtlMoveMemory(dst, src, sizeof(dst));
```
