---
name: GetWindowThreadProcessId
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Tells you which process / thread owns a window. It is the bridge from an HWND to a PID.
why_use: >-
  You have found a window; now, to work with that program's process, you need its PID. The chain <b>FindWindowW → this API → OpenProcess</b> is the most common one.
related: [FindWindowW, GetForegroundWindow, EnumWindows]
pitfalls:
  - "If you do not need the PID, you can leave `lpdwProcessId` as `NULL`. You will only get the thread ID in the return value."
keywords: [window pid, process id, thread id, HWND to PID]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetWindowThreadProcessId(
  HWND    hWnd,
  LPDWORD lpdwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to check |
| lpdwProcessId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Where the PID is written. `NULL` if not needed |






## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle to a window. Obtained from: CreateWindowExW / FindWindowW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle to a window. Not the window itself — a number you show to Windows |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **PID** | Process ID, the number of each running program. Visible in Task Manager |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

The ID of the thread that owns the window. 0 on failure.

## Example

```c
DWORD pid = 0;
GetWindowThreadProcessId(hwnd, &pid);
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, pid);
```
