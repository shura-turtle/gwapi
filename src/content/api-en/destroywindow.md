---
name: DestroyWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Destroys a window. When destroying, a `WM_DESTROY` message arrives and the child windows disappear along with it.
why_use: >-
  This API is the one that actually does the job of closing a window. <b>When you get `WM_CLOSE`, call this; when you get `WM_DESTROY`, call PostQuitMessage</b> — that is the normal sequence.
related: [CreateWindowExW, PostQuitMessage, IsWindow]
pitfalls:
  - "You can only destroy a window created by your own thread. You cannot destroy another program's window — you have to send it `WM_CLOSE`."
keywords: [destroy window, WM_DESTROY, close window]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DestroyWindow(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to destroy |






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

## Return value

Non-zero on success, 0 on failure. It fails for a window owned by another thread.

## Example

```c
case WM_CLOSE:
    DestroyWindow(hwnd);  /* WM_DESTROY will arrive */
    return 0;
```
