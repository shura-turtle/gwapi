---
name: UpdateWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Tells a window to 'redraw right now'. Normally Windows paints when it gets a chance, but this sends `WM_PAINT` immediately.
why_use: >-
  So a newly shown window does not sit empty inside, <b>calling this after ShowWindow</b> is the normal pattern.
related: [ShowWindow, BeginPaint, CreateWindowExW]
pitfalls:
  - "If there is no area to redraw (invalid region) it does nothing. To force a redraw, call InvalidateRect first."
keywords: [update window, WM_PAINT, redraw]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UpdateWindow(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to make redraw |







## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hWnd`** — a window handle. Where it comes from: CreateWindowExW / FindWindowW. Required access: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number you show Windows |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
ShowWindow(hwnd, SW_SHOW);
UpdateWindow(hwnd);   /* make it paint immediately */
```
