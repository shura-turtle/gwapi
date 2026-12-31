---
name: ReleaseSRWLockExclusive
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  Releases an SRWLock taken in exclusive mode.
  Waiting readers (or the next writer)
  will get access.
why_use: >-
  Call it every time you finish writing data. It must always be paired with
  AcquireSRWLockExclusive.
related: [AcquireSRWLockExclusive, InitializeSRWLock, LeaveCriticalSection]
pitfalls:
  - "If you took it in shared (reader) mode, release it with ReleaseSRWLockShared. Releasing it wrongly with exclusive release will corrupt the state."
  - "Releasing a lock you did not take is undefined behavior — it can crash."
keywords: [srwlock, exclusive, release, unlock, synchronization]
last_updated: "2026-12-30"
---

## Prototype

```c
void ReleaseSRWLockExclusive(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-inout">[in, out]</span> | PSRWLOCK | Pointer to the `SRWLOCK` taken in exclusive mode |







## Terms

| Term | Explanation |
|---|---|
| `PSRWLOCK` | Address of an SRW lock struct — a lock where many can read at once, but only one can write |
| **Pointer** | The address of a place in memory. Not the data itself, but where the data is. Like a house address on paper — the paper is not the house |

## Return value

No return value (`void`).

## Example

```c
AcquireSRWLockExclusive(&lock);
cache_clear();
ReleaseSRWLockExclusive(&lock);   /* do not forget */
```
