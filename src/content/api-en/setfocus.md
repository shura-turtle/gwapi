---
name: SetFocus
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Moves keyboard focus — which window / textbox receives keyboard input.
why_use: >-
  Like putting the cursor in the first textbox when a dialog opens. <b>Only the focused window receives key presses.</b>
related: [GetFocus, SetForegroundWindow, GetDlgItem]
pitfalls:
  - "You can only focus a window of your own thread. For another program, use SetForegroundWindow first."
  - "The return value is the previously focused window — not an error check."
keywords: [set focus, keyboard focus]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND SetFocus(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Window to give focus. `NULL` removes focus |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_SETFOCUS` | `0x0007` | Message received when focus is gained |
| `WM_KILLFOCUS` | `0x0008` | Message received when focus is lost |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Handle of the window that previously had focus, or `NULL` if none.

## Example

```c
SetFocus(GetDlgItem(hDlg, IDC_NAME)); /* focus the name textbox */
```
