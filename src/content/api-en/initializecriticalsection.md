---
name: InitializeCriticalSection
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  A critical section is a lock used only between threads in your own process.
  It is much faster than a mutex, because it works in user mode
  without going to the kernel. This API prepares that
  CRITICAL_SECTION structure for use.
why_use: >-
  The most common way to stop threads in one process from touching a shared
  variable / list / counter at the same time.
  It cannot be used between processes; for that you need a mutex.
related: [EnterCriticalSection, LeaveCriticalSection, DeleteCriticalSection, CreateMutexW]
pitfalls:
  - "Calling Enter without initializing will crash. Initialize it once before the threads that use it start."
  - "Re-initializing a critical section that is already in use corrupts its state."
  - "This API is not supposed to fail, but it can raise an exception if memory is insufficient. There is also a form that sets the spin count, InitializeCriticalSectionAndSpinCount."
keywords: [critical section, lock, thread, synchronization, initialize]
last_updated: "2026-12-30"
---

## Prototype

```c
void InitializeCriticalSection(
  LPCRITICAL_SECTION lpCriticalSection
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCriticalSection | <span class="sal sal-out">[out]</span> | LPCRITICAL_SECTION | Pointer to the `CRITICAL_SECTION` structure to prepare. Your program provides the memory |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Spin count values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | No spinning |
| `4000 (usual recommendation)` | `0xFA0` | Often used with InitializeCriticalSectionAndSpinCount |
| `0x80000000 bit` | `0x80000000` | Preallocate event (OR it with the spin count) |

## Terms

| Term | Explanation |
|---|---|
| `LPCRITICAL_SECTION` | Address of a critical section struct (only one thread may enter at a time) |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |

## Return value

No return value (`void`). It normally does not fail, but in low-memory conditions it can raise an exception (`STATUS_NO_MEMORY`).

## Example

```c
CRITICAL_SECTION cs;
InitializeCriticalSection(&cs);
/* ... threads can now use EnterCriticalSection(&cs) ... */
DeleteCriticalSection(&cs);
```
