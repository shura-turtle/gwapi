---
name: EndPaint
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Closes the drawing started with BeginPaint. It is telling Windows "done drawing".
why_use: >-
  Only when you call this does Windows note that "this area has been drawn". <b>Every BeginPaint must have one EndPaint</b>.
related: [BeginPaint, GetDC, ReleaseDC]
pitfalls:
  - "Do not close a DC from GetDC with this — you have to use ReleaseDC. Mixing up the pair is common."
keywords: [end paint, done drawing, close WM_PAINT]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EndPaint(
  HWND              hWnd,
  const PAINTSTRUCT *lpPaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window from BeginPaint |
| lpPaint | <span class="sal sal-in">[in]</span> | const PAINTSTRUCT * | The same struct used with BeginPaint |






## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hWnd`** — a window handle. Where you get it: CreateWindowExW / FindWindowW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `HDC` | The handle of a device context for drawing — the place you draw on screen/printer |
| **Struct** | A form gathering related data together. For example PROCESS_INFORMATION contains a handle and a PID. Each field has a meaning |

## Return value

Always returns a non-zero value.

## Example

```c
PAINTSTRUCT ps;
HDC hdc = BeginPaint(hwnd, &ps);
/* ... draw ... */
EndPaint(hwnd, &ps);
```
