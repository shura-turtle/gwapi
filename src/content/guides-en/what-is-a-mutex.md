---
title: "What is Mutex / Sync"
description: "Threads collide; sync makes them take turns. A mutex allows one holder at a time."
---

**Threads working at once collide. Sync makes them take turns.** A **mutex** is a single key: one thread holds it, the rest wait.

| Item | Meaning | Use |
|---|---|---|
| Mutex | One holder at a time | Across processes; can be named |
| Critical Section | Mutex-like, one process only | Fast, threads in one process |
| Event | Flag: "done" signal | One side waits, other signals |
| Semaphore | Seat count, e.g. max 3 | Limiting count |

**Race condition:** two threads modify the same data; result depends on who finishes first. Two `counter++` at once may add 1, not 2. Lock to prevent it.

**Deadlock:** both sides wait on each other, nobody moves. Take multiple locks in the same order everywhere.

- Always release a lock, or everyone waits forever.
- Named mutex stops a program opening twice (single instance).
- Wait with WaitForSingleObject; timeout optional.

## Related APIs

[CreateMutexW](/gwapi/en/api/createmutexw/) · [CreateEventW](/gwapi/en/api/createeventw/) · [CreateSemaphoreW](/gwapi/en/api/createsemaphorew/) · [What is a Thread](/gwapi/en/guides/what-is-a-thread/)
