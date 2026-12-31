---
name: SuspendThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Pauses a thread temporarily. Wherever the thread is,
  it stops immediately. It runs again only when ResumeThread is called.
why_use: >-
  Used by debuggers to stop a thread and inspect registers/context,
  and in techniques such as process hollowing, starting with CREATE_SUSPENDED and modifying it.
related: [ResumeThread, GetThreadContext, CreateProcessW, CreateRemoteThread]
pitfalls:
  - "There is a suspend count — suspend twice and you must resume twice before it runs again."
  - "Suspending a thread holding a lock can deadlock other threads waiting for that lock. Do not use it for synchronization."
keywords: [suspend, stop thread, pause]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD SuspendThread(
  HANDLE hThread
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the thread to stop. `THREAD_SUSPEND_RESUME` access is required |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Required access and return value

| Name | Hex | Meaning |
|---|---|---|
| `THREAD_SUSPEND_RESUME` | `0x0002` | Access that must be requested in OpenThread |
| `Return = previous suspend count` | `0, 1, 2, ...` | How many times it was stopped before the call. 0 means it was running |
| `Return = -1` | `0xFFFFFFFF` | Failure — check GetLastError() |

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hThread`** — handle of the thread. Where it comes from: CreateThread / OpenThread (NtOpenThread on NT). Required rights: must include `THREAD_SUSPEND_RESUME`.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Access rights** | The rights requested when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **Context** | All of a thread's CPU register values collected together. Used to see/change where a stopped thread is |

## Return value

Returns the previous suspend count. On failure `(DWORD)-1` + `GetLastError()`.

## Example

```c
SuspendThread(t);
/* ... inspect / modify the context ... */
ResumeThread(t);
```

## Malicious usage

**Attacker view** — The first step of process hollowing (T1055.012) and thread execution hijacking (T1055.003) — only with the target thread stopped can memory be replaced and context changed without races. Early-bird APC injection also uses a suspended new process.

**Defender view** — On its own it is not suspicious (debuggers use it too) — but the chain is visible: a new process appears with CREATE_SUSPENDED (Sysmon 1), then another process opens it with VM_WRITE access (Sysmon 10), and finally it is resumed and runs code that does not match the image.

Defense — monitor the chain of creating a suspended process followed by a cross-process write with Sysmon 1+10.
