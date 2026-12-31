---
name: EnableWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Enables or disables a window / button (the greyed-out state).
why_use: >-
  Like disabling the OK button until a form is complete. <b>A disabled control takes no clicks or keyboard input.</b>
related: [IsWindowVisible, ShowWindow, GetDlgItem]
pitfalls:
  - "The return value is not success — it says whether the window was previously disabled."
  - "Disabling a parent window also blocks input to its children."
keywords: [disable, grey out, enable button]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnableWindow(
  HWND hWnd,
  BOOL bEnable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to enable/disable |
| bEnable | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = usable, `FALSE` = disabled (grey) |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_ENABLE` | `0x000A` | Message received when enabled state changes |
| `WS_DISABLED` | `0x08000000` | Style flag for the disabled state |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero if it was previously disabled, 0 if it was previously enabled.

## Example

```c
EnableWindow(GetDlgItem(hDlg, IDOK), FALSE); /* disable OK */
```
