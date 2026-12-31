---
name: SetDlgItemTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Sets the text of a control inside a dialog directly by its ID.
why_use: >-
  No need for GetDlgItem + SetWindowTextW in two steps. <b>Just give the ID and the text.</b>
related: [GetDlgItemTextW, GetDlgItem, SetWindowTextW]
pitfalls:
  - "For a textbox it replaces all the text inside — it does not append."
keywords: [set dialog text, control text]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetDlgItemTextW(
  HWND    hDlg,
  int     nIDDlgItem,
  LPCWSTR lpString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | The dialog |
| nIDDlgItem | <span class="sal sal-in">[in]</span> | int | The control's ID |
| lpString | <span class="sal sal-in">[in]</span> | LPCWSTR | Text to set |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_SETTEXT` | `0x000C` | Message sent internally |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hDlg`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `int` | 32-bit integer (can be negative) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
SetDlgItemTextW(hDlg, IDC_STATUS, L"Ready");
```
