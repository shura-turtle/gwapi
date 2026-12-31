---
name: GetDlgItemTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Reads the text of a control inside a dialog by its ID.
why_use: >-
  To get the name / value the user typed. <b>Giving the correct buffer size matters.</b>
related: [SetDlgItemTextW, GetDlgItem, GetWindowTextW]
pitfalls:
  - "`cchMax` is how many characters fit in the buffer (including `\0`). Longer text is truncated silently."
keywords: [read dialog text, read textbox]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT GetDlgItemTextW(
  HWND   hDlg,
  int    nIDDlgItem,
  LPWSTR lpString,
  int    cchMax
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | The dialog |
| nIDDlgItem | <span class="sal sal-in">[in]</span> | int | The control's ID |
| lpString | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the text |
| cchMax | <span class="sal sal-in">[in]</span> | int | Buffer size (in characters) |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_GETTEXT` | `0x000D` | Message sent internally |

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
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes into it |
| `UINT` | 32-bit unsigned integer |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Number of characters copied (without `\0`). 0 if no text or on failure.

## Example

```c
WCHAR name[64];
GetDlgItemTextW(hDlg, IDC_NAME, name, 64);
```
