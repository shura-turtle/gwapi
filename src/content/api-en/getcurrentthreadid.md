---
name: GetCurrentThreadId
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Returns your own thread's TID number. Each thread has a number
  that is unique across the whole system.
why_use: >-
  Used to tell which thread wrote a log line, and when debugging.
related: [GetCurrentThread, GetCurrentProcessId, OpenThread]
pitfalls:
  - "A TID can be reused after the thread dies. Don't hold on to it for long."
keywords: [tid, thread id]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetCurrentThreadId(void);
```

## Parameters

No parameters.





## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **TID** | Thread ID, the number of each thread |

## Return value

Returns your TID as a DWORD.

## Example

```c
printf("tid = %lu\n", GetCurrentThreadId());
```
