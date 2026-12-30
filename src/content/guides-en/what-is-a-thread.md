---
title: "What is a Thread"
description: "A thread is a line of execution inside a process — the thing that actually runs code, one instruction after another."
---

**A thread is a line of execution inside a process.** The thread is what actually runs code, one line after another. A process has at least one thread, and it can have many.

## Think of it this way

Like a kitchen and its cooks — the process is the kitchen (the space and the equipment), and a thread is a cook (the one actually doing the work). With more cooks you can cook many dishes at once, but they share one kitchen, so they can collide.

## Key points

| Item | Meaning |
|---|---|
| Process | Space + memory + resources |
| Thread | The line that actually runs code |
| TID | A thread's ID number |
| Main thread | The first thread that exists when a process starts |

## Good to know

- Threads share the process's memory — that makes them fast, but writing at the same time can corrupt data (a race condition).
- If one thread crashes, the whole process usually goes down with it.
- If you block the UI thread for too long, the window shows Not Responding.

## Related APIs

[CreateThread](/gwapi/en/api/createthread/) · [GetCurrentThreadId](/gwapi/en/api/getcurrentthreadid/) · [CreateProcessW](/gwapi/en/api/createprocessw/)
