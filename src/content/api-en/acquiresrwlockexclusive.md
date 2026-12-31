---
name: AcquireSRWLockExclusive
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows Vista+
summary: >-
  Acquires an SRWLock in exclusive (write) mode. While you hold it, no other
  reader or writer can enter. If someone else holds it, this waits until it
  is released.
why_use: >-
  Use it when you are about to modify (write) shared data. If you only need
  to read, AcquireSRWLockShared lets multiple readers in at the same time.
related: [InitializeSRWLock, ReleaseSRWLockExclusive, EnterCriticalSection]
pitfalls:
  - "No recursion, unlike a critical section — acquiring a lock you already hold deadlocks against yourself."
  - "It does not track the owning thread. If a different thread releases it than the one that acquired it, the state can be corrupted — the acquirer must release it."
  - "There is no timeout. If you don't want to wait, use TryAcquireSRWLockExclusive."
keywords: [srwlock, exclusive, writer, lock, synchronization, acquire]
last_updated: "2026-12-30"
---

## Prototype

```c
void AcquireSRWLockExclusive(
  PSRWLOCK SRWLock
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SRWLock | <span class="sal sal-inout">[in, out]</span> | PSRWLOCK | Pointer to an initialized `SRWLOCK` |

## Terms

| Term | Meaning |
|---|---|
| `PSRWLOCK` | Address of an SRW lock struct — a lock where many can read at once, but only one can write |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |

## Return value

No return value (`void`). It returns only once the lock is acquired.

## Example

```c
AcquireSRWLockExclusive(&lock);
shared_value = 42;              /* nobody else enters while writing */
ReleaseSRWLockExclusive(&lock);
```
