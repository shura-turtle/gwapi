---
name: GetCurrentProcessId
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Returns your own process's PID number. A PID is the number Windows
  gives to each running process.
why_use: >-
  Used when writing logs, telling another program your PID, or
  debugging.
related: [GetCurrentProcess, GetCurrentThreadId, OpenProcess]
pitfalls:
  - "A PID can be reused after the process dies. You cannot identify a process forever by PID alone."
keywords: [pid, process id, own pid]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentProcessId(void);
```

## Parameters

No parameters.





## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |

## Return value

Returns your PID as a DWORD. It never fails.

## Example

```c
printf("my pid = %lu\n", GetCurrentProcessId());
```
