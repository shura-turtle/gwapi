---
name: SignalObjectAndWait
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Signals one object (for example sets an event) and waits on another, atomically in one step.
why_use: >-
  Request/reply patterns — signal 'I am done' and wait for the other side — without a race in between.
related: [WaitForSingleObject, WaitForMultipleObjects, SetEvent]
pitfalls:
  - "Only signalable objects go first — event, mutex, semaphore. A process handle cannot be signaled."
  - "Waiting INFINITE hangs forever if the other side never replies."
keywords: [signal and wait, atomic, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD SignalObjectAndWait(
  HANDLE hObjectToSignal,
  HANDLE hObjectToWaitOn,
  DWORD  dwMilliseconds,
  BOOL   bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObjectToSignal | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to signal (event/mutex/semaphore) |
| hObjectToWaitOn | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the object to wait on |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Maximum wait in ms; `INFINITE` waits forever |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` lets an APC wake the wait |

## Values

**[Return value, dwMilliseconds Values →](/gwapi/en/api/signalobjectandwait/values/)**

## Terms

### Handle details

hObjectToSignal — an event/mutex/semaphore handle from CreateEventW / CreateMutexW / CreateSemaphoreW. hObjectToWaitOn — a waitable object handle needing SYNCHRONIZE access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

One of `WAIT_OBJECT_0` / `WAIT_TIMEOUT` / `WAIT_IO_COMPLETION` / `WAIT_FAILED`.

## Example

```c
DWORD r = SignalObjectAndWait(hDoneEvent, hReplyEvent, 5000, FALSE);
if (r == WAIT_OBJECT_0) printf("reply ready\n");
```

## Malicious usage

**Attacker view** — Little direct risk, but synchronization APIs show up where malware threads coordinate, and named event/mutex names often act as infection markers.

**Defender view** — Defense — inspect unusual named synchronization objects.
