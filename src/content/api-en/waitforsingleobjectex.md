---
name: WaitForSingleObjectEx
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Waits for one object to be signaled — the version that can also wake for an APC.
why_use: >-
  Waiting alongside overlapped I/O / APC work, instead of WaitForSingleObject.
related: [WaitForSingleObject, WaitForMultipleObjectsEx, SignalObjectAndWait]
pitfalls:
  - "Only `TRUE` for bAlertable lets an APC wake it — `FALSE` makes it identical to WaitForSingleObject."
  - "Waiting INFINITE hangs if the other side never finishes."
keywords: [wait, alertable, APC, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WaitForSingleObjectEx(
  HANDLE hHandle,
  DWORD  dwMilliseconds,
  BOOL   bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to wait on |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Maximum wait in ms; `INFINITE` allowed |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` lets an APC wake the wait |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/en/api/waitforsingleobjectex/values/)**

## Terms

### Handle details

hHandle — a waitable object handle (process/thread/event/mutex/semaphore) from CreateProcessW / CreateThread / CreateEventW and similar, needing SYNCHRONIZE access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

One of `WAIT_OBJECT_0` / `WAIT_ABANDONED` / `WAIT_IO_COMPLETION` / `WAIT_TIMEOUT` / `WAIT_FAILED`.

## Example

```c
DWORD r = WaitForSingleObjectEx(hThread, 5000, TRUE);
if (r == WAIT_IO_COMPLETION) printf("APC arrived\n");
```

## Malicious usage

**Attacker view** — Alertable waits are a target for APC injection — code queued with QueueUserAPC runs in a thread waiting alertably (T1055.004).

**Defender view** — A process queueing APCs to another process's threads.

Defense — avoid alertable waits when not needed, and monitor APC queueing in the EDR.
