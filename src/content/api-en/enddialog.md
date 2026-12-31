---
name: EndDialog
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Closes a modal dialog and sends a result value back to DialogBoxParamW.
why_use: >-
  Close with this on OK / Cancel. <b>The value you pass becomes DialogBoxParamW's return value.</b>
related: [DialogBoxParamW, GetDlgItem]
pitfalls:
  - "Only for modal dialogs. For modeless dialogs (CreateDialogParamW), use DestroyWindow."
keywords: [close dialog, EndDialog]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EndDialog(
  HWND    hDlg,
  INT_PTR nResult
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDlg | <span class="sal sal-in">[in]</span> | HWND | The dialog to close |
| nResult | <span class="sal sal-in">[in]</span> | INT_PTR | Value returned to DialogBoxParamW, usually `IDOK` / `IDCANCEL` |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | Closed with OK |
| `IDCANCEL` | `2` | Closed with Cancel / Esc / X |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hDlg`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `INT_PTR` | Integer the same size as a pointer (64-bit on 64-bit Windows) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
case IDOK:
    EndDialog(hDlg, IDOK);
    return TRUE;
```
