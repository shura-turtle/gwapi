---
name: PROCESS_INFORMATION
header: processthreadsapi.h (Windows.h)
summary: >-
  Struct returned when a new process is created — its handles and IDs.
related: [CreateProcessW, CreateProcessAsUserW, OpenProcess]
last_updated: "2026-12-31"
---

CreateProcessW writes the process handle, thread handle, PID and TID into it. Both handles must be closed with CloseHandle.

## Definition

```c
typedef struct _PROCESS_INFORMATION {
  HANDLE hProcess;
  HANDLE hThread;
  DWORD  dwProcessId;
  DWORD  dwThreadId;
} PROCESS_INFORMATION;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `hProcess` | HANDLE | Handle of the new process |
| `hThread` | HANDLE | Handle of the process's main thread |
| `dwProcessId` | DWORD | Process ID (PID) |
| `dwThreadId` | DWORD | Main thread ID (TID) |

## Pitfalls

- Not closing hProcess/hThread leaks handles — they stay even after the process exits.
- A PID can be reused after the process dies — the handle is safer.
