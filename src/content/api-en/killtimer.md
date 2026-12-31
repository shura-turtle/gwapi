---
name: KillTimer
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Stops a timer started with SetTimer. If you do not stop it, `WM_TIMER` keeps coming.
why_use: >-
  Stop a timer when you no longer need it. <b>Stopping it in `WM_DESTROY`, just before the window closes,</b> is the usual pattern.
related: [SetTimer, DestroyWindow]
pitfalls:
  - "Both `hWnd` and the ID must match what was given to SetTimer. If either is wrong, it will not stop and will be left running."
keywords: [kill timer, stop timer, stop WM_TIMER]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL KillTimer(
  HWND     hWnd,
  UINT_PTR uIDEvent
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window that owns the timer (what was given to SetTimer) |
| uIDEvent | <span class="sal sal-in">[in]</span> | UINT_PTR | ID of the timer to stop |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `USER_TIMER_MINIMUM` | `0xA (10)` | Minimum timer interval (ms) |
| `USER_TIMER_MAXIMUM` | `0x7FFFFFFF` | Maximum timer interval (ms) |
| `WM_TIMER` | `0x0113` | Message received when the timer fires |

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle to a window. Obtained from: CreateWindowExW / FindWindowW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle to a window. Not the window itself — a number you show to Windows |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |

## Return value

Nonzero on success, 0 on failure.

## Example

```c
KillTimer(hwnd, 1);
```
