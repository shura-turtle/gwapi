---
name: InitializeSRWLock
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  An SRWLock (Slim Reader/Writer Lock) is a lighter lock than a critical section.
  Many readers can enter at the same time,
  while a writer must enter alone, exclusively.
  This API prepares that SRWLOCK for use.
why_use: >-
  Best when data is read often and written rarely —
  readers do not wait for each other. It is only the size of one pointer,
  so embedding it in a structure is light. It can only be used by threads
  in your own process.
related: [AcquireSRWLockExclusive, ReleaseSRWLockExclusive, InitializeCriticalSection]
pitfalls:
  - "If declared statically, you can initialize it directly with SRWLOCK_INIT; no need to call Initialize."
  - "There is no delete / cleanup API for an SRWLock — when you stop using it, just leave it."
  - "It did not exist before Windows Vista. If you must support XP, use a critical section."
keywords: [srwlock, slim reader writer, lock, synchronization, initialize]
last_updated: "2026-12-30"
---

## Prototype

```c
void InitializeSRWLock(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-out">[out]</span> | PSRWLOCK | Pointer to the `SRWLOCK` structure to prepare |






## Terms

| Term | Explanation |
|---|---|
| `PSRWLOCK` | Address of an SRW lock struct — a lock where many can read at once but only one can write |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |

## Return value

No return value (`void`). It does not fail.

## Example

```c
SRWLOCK lock;
InitializeSRWLock(&lock);
/* or, if static: SRWLOCK lock = SRWLOCK_INIT; */
```
