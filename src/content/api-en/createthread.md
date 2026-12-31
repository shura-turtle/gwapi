---
name: CreateThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Starts a new thread inside your own process. A thread is one line of
  work running at the same time within a process.
why_use: >-
  When you want to do two things at once — for example downloading a file
  in the background without freezing the UI. To open one in another
  process, use CreateRemoteThread.
related: [CreateRemoteThread, ExitThread, WaitForSingleObject, SuspendThread]
pitfalls:
  - "For a thread that uses the C runtime (malloc, printf), _beginthreadex is safer. CreateThread does not set up CRT per-thread data."
  - "Do not forget to close the thread handle. Even after the thread finishes, the kernel object remains if the handle is not closed."
  - "The thread function must be in DWORD WINAPI form; its return value becomes the exit code."
keywords: [create thread, multithread]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateThread(
  LPSECURITY_ATTRIBUTES   lpThreadAttributes,
  SIZE_T                  dwStackSize,
  LPTHREAD_START_ROUTINE  lpStartAddress,
  LPVOID                  lpParameter,
  DWORD                   dwCreationFlags,
  LPDWORD                 lpThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL` |
| dwStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Stack size. `0` means default (1 MB) |
| lpStartAddress | <span class="sal sal-in">[in]</span> | LPTHREAD_START_ROUTINE | Function where the thread starts — in `DWORD WINAPI Func(LPVOID)` form |
| lpParameter | <span class="sal sal-in">[in]</span> | LPVOID | One argument to give the function |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` = run immediately. `CREATE_SUSPENDED` = starts paused |
| lpThreadId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Receives the thread ID. `NULL` if not needed |

## Values

All values used on this page are collected here — no need to look elsewhere.

### dwCreationFlags — thread creation flags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | Runs immediately |
| `CREATE_SUSPENDED` | `0x00000004` | Starts paused — runs only after ResumeThread |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize is the reserve size (not commit) |

## Terms

| Term | Explanation |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — for the API to write the answer number there |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A thread handle on success. `NULL` + `GetLastError()` on failure.

## Example

```c
DWORD WINAPI Worker(LPVOID p) {
    printf("thread running\n");
    return 0;
}
HANDLE t = CreateThread(NULL, 0, Worker, NULL, 0, NULL);
WaitForSingleObject(t, INFINITE);
CloseHandle(t);
```
