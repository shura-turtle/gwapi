---
name: ShowWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Shows / hides / resizes a window. After creating it with CreateWindowExW, showing it with this is the norm.
why_use: >-
  Just creating a window does not make it appear. <b>Showing, hiding, and minimizing</b> can all be done with this one API.
related: [CreateWindowExW, UpdateWindow, DestroyWindow]
pitfalls:
  - "The return is not 'success' — it returns whether it was previously visible. It cannot be used to check for errors."
keywords: [show window, display window, SW_SHOW, SW_HIDE, minimize]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ShowWindow(
  HWND hWnd,
  int  nCmdShow
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to show / hide |
| nCmdShow | <span class="sal sal-in">[in]</span> | int | `SW_SHOW` show, `SW_HIDE` hide, `SW_MINIMIZE` shrink, `SW_MAXIMIZE` enlarge |

## Values

**[nCmdShow (SW_*) Values →](/gwapi/en/api/showwindow/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that identifies it to Windows |
| `int` | 32-bit integer (can be negative) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero if the window was previously visible; 0 if it was hidden.

## Example

```c
ShowWindow(hwnd, SW_SHOW);     /* show */
ShowWindow(hwnd, SW_HIDE);     /* hide */
```
