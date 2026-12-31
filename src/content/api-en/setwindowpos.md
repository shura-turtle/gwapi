---
name: SetWindowPos
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Changes a window's position, size, and stacking order (z-order) in one call. Also the way to keep a window always on top.
why_use: >-
  MoveWindow only does position and size. When you also need <b>topmost, show/hide, or moving without taking focus</b>, this is the API.
related: [MoveWindow, ShowWindow, SetForegroundWindow, CreateWindowExW]
pitfalls:
  - "Without `SWP_NOMOVE` / `SWP_NOSIZE` in `uFlags`, X/Y/cx/cy are really applied — block the values you do not want changed with flags."
  - "To drop topmost, pass `HWND_NOTOPMOST` as hWndInsertAfter; `HWND_TOP` alone does not remove topmost."
keywords: [move window, topmost, z-order, SWP_NOSIZE, always on top]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetWindowPos(
  HWND hWnd,
  HWND hWndInsertAfter,
  int  X,
  int  Y,
  int  cx,
  int  cy,
  UINT uFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to change |
| hWndInsertAfter | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Which window to place it after, or `HWND_TOP` / `HWND_TOPMOST` etc. |
| X / Y | <span class="sal sal-in">[in]</span> | int | New position (relative to parent window / screen) |
| cx / cy | <span class="sal sal-in">[in]</span> | int | New width / height (pixels) |
| uFlags | <span class="sal sal-in">[in]</span> | UINT | Flags for what to change or leave alone. Combine `SWP_NOMOVE`, `SWP_NOSIZE`, etc. with `|` |

## Values

**[uFlags (SWP_*), hWndInsertAfter Values →](/gwapi/en/api/setwindowpos/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **`hWndInsertAfter`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `int` | 32-bit integer (can be negative) |
| `UINT` | 32-bit unsigned integer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero on success; 0 on failure, then check `GetLastError()`.

## Example

```c
/* Keep always on top, do not move or resize */
SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0,
             SWP_NOMOVE | SWP_NOSIZE);
```


## Malicious usage

**Attacker view** — **Technique — UI overlay / clickjacking style.** Malware keeps its window always on top with `HWND_TOPMOST` and draws a fake form over a bank/login window. The user types their password into the fake.

**Defender view** — An unknown process owning a topmost window covering another app's login area is suspicious. EDR can watch `SetWindowPos` calls with `HWND_TOPMOST`.

Defense — Rely on a password manager refusing to auto-fill on the wrong domain, and check the real window with Alt+Tab when in doubt.
