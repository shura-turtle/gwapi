---
name: ResumeThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Makes a stopped thread run again. The counterpart of SuspendThread.
  This is also what is used to start a process/thread started with CREATE_SUSPENDED.
why_use: >-
  Mainly used in techniques where a process is started suspended, its memory and context are modified, and only then it is made to run.
related: [SuspendThread, CreateProcessW, CreateThread, SetThreadContext]
pitfalls:
  - "It only really runs when the suspend count reaches 0. If suspended twice, one resume is not enough."
keywords: [resume, run thread again, suspended]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD ResumeThread(
  HANDLE hThread
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to run again. `THREAD_SUSPEND_RESUME` access is required |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access and return value

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_SUSPEND_RESUME` | `0x0002` | Access that must have been requested in OpenThread |
| `Return = previous suspend count` | `0, 1, 2, ...` | Number of times it had been suspended before the call. 0 means it was running |
| `Return = -1` | `0xFFFFFFFF` | Failed — check GetLastError() |

## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hThread`** — handle of the thread. Where it comes from: CreateThread / OpenThread (NtOpenThread for NT). Required access: must include `THREAD_SUSPEND_RESUME`.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than what you requested. Requesting only what you need makes success more likely |

## Return value

Returns the previous suspend count. If it returns `1`, with this call it really starts running. On failure, `(DWORD)-1`.

## Example

```c
/* start the child started with CREATE_SUSPENDED */
ResumeThread(pi.hThread);
```

## Malicious usage

**Attacker view** — The final step of a hollowing / hijacking chain — it makes the thread run again with replaced code or a changed instruction pointer (T1055.012 / T1055.003). In early-bird APC, too, the queued APC only starts once resume is done.

**Defender view** — The signal is in what happened before the resume — Sysmon 1 (suspended process creation), Sysmon 10 (cross-process access/write), and the process's disk image not matching the code in memory (a sign of a hollowed process). EDRs can check for image-vs-memory mismatch.

Defense — use an EDR to check whether the code running after resume matches the disk image, and keep hollowed process detection enabled.
