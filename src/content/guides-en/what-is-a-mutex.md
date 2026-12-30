---
title: "What is Mutex / Sync"
description: "When many threads work at the same time they can collide with each other. Sync is the system that arranges for them to take turns."
---

**When many threads work at the same time, they can collide with each other. Sync is the system that arranges for them to take turns.**

## The bathroom-key example

One bathroom, many people — and only one key. Whoever gets the key goes in; the rest wait. On the way out, you hand the key back. A **mutex** is that key — only one thread can hold it at a time.

## Kinds of sync

| Item | Meaning | Where it's used |
|---|---|---|
| Mutex | One key, only one goes in | Works across processes too, and can be given a name |
| Critical Section | Like a mutex, but only within one process | Fast; for threads inside a single process |
| Event | Raising a flag — signalling "done" | One side waits, the other side signals |
| Semaphore | Based on a seat count — for example, up to 3 can enter | For limiting a count |

## What a race condition is

When two threads modify the same data at the same time, the result depends on who finishes first. For example, if two threads both do counter++ at the same time, it might go up by only 1 instead of 2. That's why you lock.

## What a deadlock is

Both sides waiting on each other and nobody moving — like two cars facing each other, stuck in a narrow street. If you take two locks, taking them in the same order is what prevents this.

## Things to know

- Once you take a lock, don't forget to give it back — if you don't, everyone else waits forever.
- A named mutex is used to stop a program from being opened twice (single instance).
- Waiting is done with WaitForSingleObject — you can set a timeout.

## Related APIs

[CreateMutexW](/gwapi/en/api/createmutexw/) · [CreateEventW](/gwapi/en/api/createeventw/) · [CreateSemaphoreW](/gwapi/en/api/createsemaphorew/) · [What is a Thread](/gwapi/en/guides/what-is-a-thread/)
