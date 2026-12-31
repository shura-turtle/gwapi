---
name: GetExitCodeThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Asks whether a thread has finished, and if so, its exit code.
why_use: >-
  Checking a worker thread's result after waiting for it; waiting first with WaitForSingleObject is the reliable order.
related: [GetExitCodeProcess, ExitThread, WaitForSingleObject]
pitfalls:
  - "A running thread returns STILL_ACTIVE (259) — indistinguishable from a thread that really exited with 259."
  - "Polling this in a loop burns CPU — use a wait API."
keywords: [exit code, thread, STILL_ACTIVE]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetExitCodeThread(
  HANDLE  hThread,
  LPDWORD lpExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread |
| lpExitCode | <span class="sal sal-out">[out]</span> | LPDWORD | Receives the exit code |

## Values

**[lpExitCode Values →](/gwapi/en/api/getexitcodethread/values/)**

## Terms

### Handle details

hThread — a thread handle from CreateThread / OpenThread, needing THREAD_QUERY_INFORMATION access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPDWORD` | Address of a DWORD — the API stores the answer there |

## Return value

`TRUE` on success (exit code in lpExitCode), `FALSE` + `GetLastError()` on failure.

## Example

```c
WaitForSingleObject(hThread, INFINITE);
DWORD code; GetExitCodeThread(hThread, &code);
printf("thread exit: %lu\n", code);
```

## Malicious usage

**Attacker view** — Little direct risk; malware using remote-thread injection checks whether its injected thread finished (T1055).

**Defender view** — Defense — focus monitoring on thread creation in other processes (Sysmon Event 8).
