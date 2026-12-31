---
name: SetWindowTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Changes a window's title text. For buttons and text boxes, it changes the text inside them too.
why_use: >-
  Used when you want to show status in the title or change a button's text. The easiest way to handle <b>controls' text</b>.
related: [GetWindowTextW, SendMessageW, FindWindowW]
pitfalls:
  - "Another program's window title cannot be changed with this. Only windows in your own process work."
keywords: [set window text, SetWindowTextA, change title, set text]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetWindowTextW(
  HWND    hWnd,
  LPCWSTR lpString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window / control whose text changes |
| lpString | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The new text. `NULL` clears it |






## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that identifies it to Windows |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success non-zero; 0 on failure.

## Example

```c
SetWindowTextW(hwnd, L"Done - gwapi");
SetWindowTextW(hButton, L"Click");
```
