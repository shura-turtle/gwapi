---
name: GetWindowTextW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Reads a window's title text. The text of buttons / textboxes can also be obtained this way.
why_use: >-
  Use it when you want text the user typed, or to check a window title. It is <b>the counterpart of SetWindowTextW</b>.
related: [SetWindowTextW, GetClassNameW, FindWindowW]
pitfalls:
  - "If the buffer is too small the text is truncated. Give the exact buffer size in `nMaxCount` (including the terminating null)."
  - "You generally cannot read the textbox text of another program this way — you only get the title."
keywords: [get window text, GetWindowTextA, read title, get text]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetWindowTextW(
  HWND   hWnd,
  LPWSTR lpString,
  int    nMaxCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window / control whose text you want |
| lpString | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer the text is written into |
| nMaxCount | <span class="sal sal-in">[in]</span> | int | Maximum number of characters that fit in the buffer (including the null) |






## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle to a window. Obtained from: CreateWindowExW / FindWindowW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle to a window. Not the window itself — a number you show to Windows |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A region of memory for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated or overflows |

## Return value

The number of characters copied (excluding the null). 0 if there is no text or on failure.

## Example

```c
WCHAR buf[256];
int n = GetWindowTextW(hwnd, buf, 256);
if (n > 0) wprintf(L"title: %s\n", buf);
```
