---
name: GetClassNameW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Reads a window's class name. For example Notepad gives `Notepad`, Chrome gives `Chrome_WidgetWin_1`, and so on.
why_use: >-
  Used to tell what program / control type a window is. <b>If you want to know the class name first so you can search with FindWindowW</b>, investigate with this.
related: [FindWindowW, EnumWindows, RegisterClassExW, GetWindowTextW]
pitfalls:
  - "Class names can change when the program version changes. Depending on one too rigidly can break later."
keywords: [class name, GetClassNameA, window class]
last_updated: "2026-12-30"
---

## Prototype

```c
int GetClassNameW(
  HWND   hWnd,
  LPWSTR lpClassName,
  int    nMaxCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Window to check |
| lpClassName | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the name |
| nMaxCount | <span class="sal sal-in">[in]</span> | int | Buffer size (including the null) |





## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hWnd`** — handle of the window. Obtained from: CreateWindowExW / FindWindowW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that refers to it in Windows |
| `LPWSTR` | Address of a buffer for a Unicode string. The API writes the string there — provide a large enough buffer in advance |
| `int` | 32-bit integer (can be negative) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value

The number of characters copied. 0 on failure.

## Example

```c
WCHAR cls[128];
if (GetClassNameW(hwnd, cls, 128) > 0)
    wprintf(L"class: %s\n", cls);
```
