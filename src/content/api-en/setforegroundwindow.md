---
name: SetForegroundWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Tries to bring a window to the very front and give it keyboard focus.
why_use: >-
  Used when you want your program to come back in front of the user. But <b>Windows restricts this strictly</b> — so programs cannot bother the user.
related: [GetForegroundWindow, ShowWindow, FindWindowW]
pitfalls:
  - "It fails very often. If the user is using another program, Windows may refuse and only flash the taskbar button. Always check the return value."
keywords: [set foreground, bring window to front, give focus]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetForegroundWindow(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to bring to the front |






## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that identifies it to Windows |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success non-zero; 0 if Windows refuses.

## Example

```c
if (!SetForegroundWindow(hwnd)) {
    /* Windows won't allow it - only the taskbar will flash */
}
```
