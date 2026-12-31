---
name: EnterCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Takes the critical section lock. If another thread holds it,
  it stops and waits here until that thread releases it. Only once it
  has it does the next line proceed.
why_use: >-
  You call it before the piece of code (the critical section) that will
  handle shared data. Only then will just one thread run that code at a time.
related: [InitializeCriticalSection, LeaveCriticalSection, DeleteCriticalSection]
pitfalls:
  - "The owning thread itself can Enter again (recursion) — but it only truly releases once you Leave the same number of times you Entered."
  - "If you return without Leaving, the remaining threads will wait forever (deadlock). Be careful to include Leave on error paths too."
  - "It is only for threads inside your own process. If you want to protect across processes, use a mutex."
keywords: [critical section, enter, lock, thread, synchronization, recursion]
last_updated: "2026-12-30"
---

## Prototype

```c
void EnterCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-inout">[in, out]</span> | LPCRITICAL_SECTION | A pointer to an already-initialized `CRITICAL_SECTION` |






## Terms

| Term | Explanation |
|---|---|
| `LPCRITICAL_SECTION` | The address of a critical section struct (only one thread may enter at a time) |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |

## Return value

There is no return value (`void`). It only returns once it has the lock — if another thread holds it, it waits until that thread releases it. You cannot give a timeout. If you do not want to wait, use `TryEnterCriticalSection`.

## Example

```c
EnterCriticalSection(&cs);
counter++;              /* only one thread reaches this spot at a time */
LeaveCriticalSection(&cs);
```
