---
name: IsWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Checks whether an HWND is still a real window. Once a window is closed, the old handle is no longer valid.
why_use: >-
  If you keep a handle for a long time, check it each time before use. <b>Sending a message to a dead window</b> is a common bug.
related: [FindWindowW, DestroyWindow, EnumWindows]
pitfalls:
  - "Windows reuses HWND values — an old one can die and a new window can get the same value. `TRUE` does not guarantee it is the original window."
keywords: [is window, is it a window, check handle]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsWindow(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The handle to check |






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

Nonzero if it is still a real window, otherwise 0.

## Example

```c
if (IsWindow(hwnd))
    ShowWindow(hwnd, SW_SHOW);
else
    hwnd = NULL;   /* it is dead */
```
