---
title: "What is a Thread"
description: "A thread is a line of execution inside a process — what actually runs code."
---

**A thread is a line of execution inside a process** — what actually runs code. A process has at least one, can have many.

| Item | Meaning |
|---|---|
| Process | Space + memory + resources |
| Thread | Line that runs code |
| TID | Thread ID number |
| Main thread | First thread at process start |

- Threads share process memory: fast, but simultaneous writes corrupt data (race condition).
- One thread crashes → whole process usually dies.
- Blocking the UI thread → window shows Not Responding.

## Related APIs

[CreateThread](/gwapi/en/api/createthread/) · [GetCurrentThreadId](/gwapi/en/api/getcurrentthreadid/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
