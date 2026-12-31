---
name: ExitThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Stops your own thread itself. You can leave an exit code.
  It is the same as returning from the function, but it can be called
  from anywhere.
why_use: >-
  Used when you want to stop in the middle of the thread function.
  But normally returning is cleaner.
related: [CreateThread, TerminateThread, GetCurrentThread]
pitfalls:
  - "ExitThread does not call C++ destructors. Objects on the stack will be left without cleanup."
  - "If the main thread calls ExitThread, the other threads keep running — the process is not dead yet."
keywords: [exit thread, stop thread]
last_updated: "2026-12-30"
---

## Prototype

```c
void ExitThread(
  DWORD dwExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwExitCode | <span class="sal sal-in">[in]</span> | DWORD | The thread exit code. It can be looked at again with GetExitCodeThread |






## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |

## Return value

It does not come back — the thread stops at this spot.

## Example

```c
DWORD WINAPI Worker(LPVOID p) {
    if (!p) ExitThread(1); /* stop if there is no argument */
    return 0;
}
```
