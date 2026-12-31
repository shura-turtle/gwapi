---
name: WaitForMultipleObjectsEx
dll: kernel32.dll
header: synchapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Waits for one or all of several objects to be signaled — the version that can wake for an APC.
why_use: >-
  Waiting for several threads while also accepting APC/overlapped I/O completions.
related: [WaitForMultipleObjects, WaitForSingleObjectEx, MsgWaitForMultipleObjects]
pitfalls:
  - "At most 64 handles (MAXIMUM_WAIT_OBJECTS)."
  - "With bWaitAll `TRUE` and mutexes, it returns only when all are acquired — mind deadlocks."
keywords: [wait, multiple, alertable, APC]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD WaitForMultipleObjectsEx(
  DWORD        nCount,
  const HANDLE *lpHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds,
  BOOL         bAlertable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | Number of handles (maximum 64) |
| lpHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | Array of handles to wait on |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = all signaled, `FALSE` = any one |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Maximum wait in ms; `INFINITE` allowed |
| bAlertable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` lets an APC wake the wait |

## Values

**[Return value, Limits Values →](/gwapi/en/api/waitformultipleobjectsex/values/)**

## Terms

### Handle details

Each handle in lpHandles is a waitable object handle needing SYNCHRONIZE access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `const HANDLE*` | Address of an array of handles. C = constant; the API only reads it |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Returns `WAIT_OBJECT_0` plus the index of the signaled handle; `WAIT_IO_COMPLETION` for an APC, `WAIT_TIMEOUT` on timeout.

## Example

```c
HANDLE hs[2] = { hThread1, hThread2 };
DWORD r = WaitForMultipleObjectsEx(2, hs, TRUE, INFINITE, TRUE);
```

## Malicious usage

**Attacker view** — Alertable waits are an APC-injection target (T1055.004) — queued code runs in the waiting thread.

**Defender view** — Defense — avoid alertable waits when not needed, and monitor APC queueing into other processes.
