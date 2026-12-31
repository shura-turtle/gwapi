---
name: CRITICAL_SECTION
header: winnt.h (Windows.h) — RTL_CRITICAL_SECTION, typedef in winbase.h
summary: >-
  In-process thread lock struct — lighter than a mutex.
related: [InitializeCriticalSection, EnterCriticalSection, LeaveCriticalSection, DeleteCriticalSection]
last_updated: "2026-12-31"
---

Initialize with InitializeCriticalSection, use EnterCriticalSection/LeaveCriticalSection. Not a kernel object, so it cannot cross processes.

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

- Never edit the fields directly — treat the struct as opaque and use the APIs.
- The same thread may re-enter (recursive) — an SRWLock may not.
- Make sure nobody is using it before DeleteCriticalSection.
