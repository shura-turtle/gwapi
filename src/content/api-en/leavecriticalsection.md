---
name: LeaveCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Releases a critical section lock. The next waiting thread
  will be allowed in.
why_use: >-
  Call it every time you finish handling shared data. It must always be paired
  with Enter — leaving one unmatched causes a deadlock.
related: [EnterCriticalSection, InitializeCriticalSection, DeleteCriticalSection]
pitfalls:
  - "Call Leave as many times as you called Enter. If you entered twice recursively, one Leave does not release it yet."
  - "Calling Leave on a critical section you do not own corrupts its state and causes hard-to-find bugs."
keywords: [critical section, leave, unlock, thread, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void LeaveCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | Pointer to the `CRITICAL_SECTION` you own |






## Terms

| Term | Explanation |
|---|---|
| `LPCRITICAL_SECTION` | Address of a critical section struct (only one thread may enter at a time) |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |

## Return value

No return value (`void`).

## Example

```c
EnterCriticalSection(&cs);
list_add(item);
LeaveCriticalSection(&cs);   /* do not forget */
```
