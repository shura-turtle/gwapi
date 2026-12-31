---
name: MessageBoxW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Shows a popup box with a short message and OK / Cancel buttons. The easiest API to try when writing a window program.
why_use: >-
  To show an error or ask the user something, you do not need to build your own window. <b>With a single line</b> the box appears and you learn which button was pressed.
related: [CreateWindowExW, ShowWindow]
pitfalls:
  - "While the box is showing, the program stops and waits there. Calling it repeatedly from inside the message loop can pile up windows."
keywords: [message box, popup, alert, MessageBoxA, warning box, OK Cancel]
last_updated: "2026-12-30"
---

## Prototype

```c
int MessageBoxW(
  HWND    hWnd,
  LPCWSTR lpText,
  LPCWSTR lpCaption,
  UINT    uType
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | The box's owner window. Pass `NULL` if there is none |
| lpText | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Text shown inside the box, e.g. `L"Hello"` |
| lpCaption | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Title text at the top of the box |
| uType | <span class="sal sal-in">[in]</span> | UINT | Button and icon type. Combine `MB_OK`, `MB_YESNO`, `MB_ICONERROR`, etc. with `\|` |

## Values

**[uType, Return value Values →](/gwapi/en/api/messageboxw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `UINT` | 32-bit unsigned integer |
| `int` | 32-bit integer (can be negative) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Returns the button that was pressed — `IDOK`, `IDCANCEL`, `IDYES`, `IDNO`, etc. On failure it returns 0 and you check `GetLastError()`.

## Example

```c
int r = MessageBoxW(NULL, L"Continue?", L"Question",
                    MB_YESNO | MB_ICONQUESTION);
if (r == IDYES) { /* user pressed Yes */ }
```
