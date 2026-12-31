---
name: GetDlgItem
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Finds a control (button, textbox) inside a dialog by its ID and returns its handle.
why_use: >-
  To change a control's text or disable it, you first need its handle. <b>This turns an ID into a handle.</b>
related: [SetDlgItemTextW, GetDlgItemTextW, EnableWindow, DialogBoxParamW]
pitfalls:
  - "A wrong ID returns `NULL` — check before use."
  - "It also works on non-dialog windows to find child controls."
keywords: [find control, dialog item, IDC_]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetDlgItem(
  HWND hDlg,
  int  nIDDlgItem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | The dialog (or parent window) |
| nIDDlgItem | <span class="sal sal-in">[in]</span> | int | The control's ID, e.g. `IDC_NAME`, `IDOK` |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK button ID |
| `IDCANCEL` | `2` | Cancel button ID |
| `IDC_STATIC` | `-1` | Static text (no ID) |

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
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Handle of the control, or `NULL` if not found.

## Example

```c
HWND edit = GetDlgItem(hDlg, IDC_NAME);
SetFocus(edit);
```
