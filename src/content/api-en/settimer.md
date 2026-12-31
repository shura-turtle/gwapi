---
name: SetTimer
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Sets a timer that repeatedly sends a `WM_TIMER` message. Used, for example, to do something every second.
why_use: >-
  Used for showing a clock, checking status, and animation. <b>Without creating a new thread</b>, work can be done on a schedule.
related: [KillTimer, GetMessageW, DispatchMessageW]
pitfalls:
  - "The timer is not exact — if the message queue is blocked, it arrives late. Do not use it when precise timing is needed."
  - "Calling again with the same ID replaces the old timer."
keywords: [set timer, WM_TIMER, set interval, timer]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT_PTR SetTimer(
  HWND      hWnd,
  UINT_PTR  nIDEvent,
  UINT      uElapse,
  TIMERPROC lpTimerFunc
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Window that receives `WM_TIMER`. If `NULL`, only a callback can be used |
| nIDEvent | <span class="sal sal-in">[in]</span> | UINT_PTR | Timer ID. Choose your own (e.g. 1) |
| uElapse | <span class="sal sal-in">[in]</span> | UINT | Every how many milliseconds to send. 1000 = 1 second |
| lpTimerFunc | <span class="sal sal-in">[in]</span> | TIMERPROC | Callback function. `NULL` if you only want `WM_TIMER` |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `USER_TIMER_MINIMUM` | `0xA (10)` | Minimum timer interval (ms) |
| `USER_TIMER_MAXIMUM` | `0x7FFFFFFF` | Maximum timer interval (ms) |
| `WM_TIMER` | `0x0113` | Message received when the timer fires |

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that identifies it to Windows |
| `UINT` | 32-bit unsigned integer |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address; Windows calls it |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success the timer ID; 0 on failure. If `hWnd` is `NULL`, the returned ID is what you must use with KillTimer.

## Example

```c
SetTimer(hwnd, 1, 1000, NULL);   /* every 1 second */

/* inside WndProc */
case WM_TIMER:
    if (wParam == 1) { /* one second has passed */ }
    return 0;
```
