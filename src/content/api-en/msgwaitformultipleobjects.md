---
name: MsgWaitForMultipleObjects
dll: user32.dll
header: winuser.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Waits for objects to be signaled and for window messages to arrive, at the same time.
why_use: >-
  A UI thread can wait for a thread/process to finish while still receiving messages, so the window does not freeze.
related: [WaitForMultipleObjects, WaitForSingleObject, GetMessageW]
pitfalls:
  - "When a message wakes it, you must fetch the message yourself with PeekMessage/GetMessage — this API does not."
  - "Message types not in dwWakeMask will not wake it."
keywords: [wait, message, UI thread, synchronization]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD MsgWaitForMultipleObjects(
  DWORD        nCount,
  const HANDLE *pHandles,
  BOOL         bWaitAll,
  DWORD        dwMilliseconds,
  DWORD        dwWakeMask
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nCount | <span class="sal sal-in">[in]</span> | DWORD | Number of handles in pHandles (maximum 63) |
| pHandles | <span class="sal sal-in">[in]</span> | const HANDLE* | Array of handles to wait on |
| bWaitAll | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = all signaled, `FALSE` = any one |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | Maximum wait in ms; `INFINITE` allowed |
| dwWakeMask | <span class="sal sal-in">[in]</span> | DWORD | Which message types wake it — usually `QS_ALLINPUT` |

## Values

**[dwWakeMask, Return value Values →](/gwapi/en/api/msgwaitformultipleobjects/values/)**

## Terms

### Handle details

Each handle in pHandles is a waitable object handle (process/thread/event/mutex) needing SYNCHRONIZE access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `const HANDLE*` | Address of an array of handles. C = constant; the API only reads it |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`WAIT_OBJECT_0 + index` for a handle, `WAIT_OBJECT_0 + nCount` for a message, `WAIT_TIMEOUT` on timeout.

## Example

```c
DWORD r = MsgWaitForMultipleObjects(1, &hThread, FALSE, INFINITE, QS_ALLINPUT);
if (r == WAIT_OBJECT_0 + 1) { /* message arrived: fetch with PeekMessage */ }
```

## Malicious usage

**Attacker view** — Waiting on a UI thread while receiving messages pairs with keyloggers/message hooks in malware; direct risk is low.

**Defender view** — Defense — check for unnecessary global hooks and odd processes waiting on messages.
