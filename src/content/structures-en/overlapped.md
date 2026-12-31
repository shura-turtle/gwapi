---
name: OVERLAPPED
header: minwinbase.h (Windows.h)
summary: >-
  Struct tracking the state and offset of one async (overlapped) I/O operation.
related: [ReadFile, WriteFile, GetOverlappedResult, CreateFileW]
last_updated: "2026-12-31"
---

Async ReadFile/WriteFile on FILE_FLAG_OVERLAPPED file/pipe. Don't touch until completion.

## Definition

```c
typedef struct _OVERLAPPED {
  ULONG_PTR Internal;
  ULONG_PTR InternalHigh;
  union {
    struct { DWORD Offset; DWORD OffsetHigh; };
    PVOID Pointer;
  };
  HANDLE hEvent;
} OVERLAPPED;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Internal` | ULONG_PTR | Used by the OS — holds the status. Do not touch |
| `InternalHigh` | ULONG_PTR | Used by the OS — bytes transferred |
| `Offset / OffsetHigh` | DWORD | Where in the file to start (64-bit offset in two parts) |
| `hEvent` | HANDLE | Event handle signalled on completion. Can be NULL |

## Pitfalls

- Freeing the struct/buffer before completion crashes.
- Each concurrent operation needs its own OVERLAPPED — never share one.
- Zero the struct before use (except hEvent).
