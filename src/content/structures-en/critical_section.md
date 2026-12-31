---
name: CRITICAL_SECTION
header: winnt.h (Windows.h) — RTL_CRITICAL_SECTION, typedef in winbase.h
summary: >-
  In-process thread lock struct — lighter than a mutex.
related: [InitializeCriticalSection, EnterCriticalSection, LeaveCriticalSection, DeleteCriticalSection]
last_updated: "2026-12-31"
---

InitializeCriticalSection, then Enter/LeaveCriticalSection. Not a kernel object — cannot cross processes.

## Definition

```c
typedef struct _RTL_CRITICAL_SECTION {
  PRTL_CRITICAL_SECTION_DEBUG DebugInfo;
  LONG   LockCount;
  LONG   RecursionCount;
  HANDLE OwningThread;   // thread ID of owner
  HANDLE LockSemaphore;
  ULONG_PTR SpinCount;
} RTL_CRITICAL_SECTION;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `LockCount` | LONG | -1 = free, 0+ = locked or waiters |
| `RecursionCount` | LONG | How many times the owner re-entered |
| `OwningThread` | HANDLE | ID of the thread holding the lock |
| `SpinCount` | ULONG_PTR | Spins before dropping into the kernel |

## Pitfalls

- Never edit fields directly — opaque struct, APIs only.
- The same thread may re-enter (recursive) — an SRWLock may not.
- Make sure nobody is using it before DeleteCriticalSection.
