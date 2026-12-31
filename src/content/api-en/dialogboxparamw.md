---
name: DialogBoxParamW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Opens a modal dialog from a resource template — it only returns when the dialog closes.
why_use: >-
  For Settings / About style dialogs. <b>Modal means the parent window cannot be clicked until the dialog closes.</b>
related: [EndDialog, GetDlgItem, MessageBoxW]
pitfalls:
  - "Close the dialog only with EndDialog — DestroyWindow leaves the program stuck inside this API."
  - "DlgProc returns `TRUE` if it handled the message, `FALSE` if not — unlike WndProc."
keywords: [open dialog, modal dialog, DialogBoxParamA]
last_updated: "2026-12-31"
---

## Prototype

```c
INT_PTR DialogBoxParamW(
  HINSTANCE hInstance,
  LPCWSTR   lpTemplateName,
  HWND      hWndParent,
  DLGPROC   lpDialogFunc,
  LPARAM    dwInitParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HINSTANCE | Handle of the program/DLL containing the dialog resource |
| lpTemplateName | <span class="sal sal-in">[in]</span> | LPCWSTR | Dialog resource name, or `MAKEINTRESOURCEW(id)` |
| hWndParent | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Parent window. It is blocked while modal |
| lpDialogFunc | <span class="sal sal-in">[in]</span> | DLGPROC | Function that handles dialog messages |
| dwInitParam | <span class="sal sal-in">[in]</span> | LPARAM | Data sent with `WM_INITDIALOG`. Usually 0 |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `WM_INITDIALOG` | `0x0110` | Message received when the dialog starts |
| `IDOK` | `1` | OK button ID |
| `IDCANCEL` | `2` | Cancel button ID |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hInstance`** — handle of the DLL/module. Where you get it: LoadLibraryW / GetModuleHandleW. Required rights: only within the rights requested when it was opened.
- **`hWndParent`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINSTANCE` | Handle of a program/DLL — the same as HMODULE |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `DLGPROC` | Address of the callback function that handles dialog messages |
| `LPARAM` | Pointer-sized value sent with a message. Meaning depends on the message |
| `INT_PTR` | Integer the same size as a pointer (64-bit on 64-bit Windows) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

The value passed to EndDialog. On failure -1, then check `GetLastError()`.

## Example

```c
INT_PTR r = DialogBoxParamW(hInst, MAKEINTRESOURCEW(IDD_SETTINGS),
                            hwnd, SettingsProc, 0);
if (r == IDOK) { /* Save pressed */ }
```
