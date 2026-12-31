---
name: GetWindowLongPtrW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Reads a window's internal values: style, WndProc address, your own stored data, and more.
why_use: >-
  To learn what style a window was created with, or to <b>get back a pointer you stored</b> in the window.
related: [SetWindowLongPtrW, CreateWindowExW, GetWindowThreadProcessId]
pitfalls:
  - "Failure returns 0, but the value itself can legitimately be 0 — call `SetLastError(0)` first, then check."
  - "The old 32-bit `GetWindowLongW` truncates pointer values. Use this Ptr version."
keywords: [read window style, GWLP_USERDATA, WndProc address]
last_updated: "2026-12-31"
---

## Prototype

```c
LONG_PTR GetWindowLongPtrW(
  HWND hWnd,
  int  nIndex
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to read |
| nIndex | <span class="sal sal-in">[in]</span> | int | Which value to read, e.g. `GWL_STYLE`, `GWLP_USERDATA` |

## Values

**[nIndex (GWL_*/GWLP_*) Values →](/gwapi/en/api/getwindowlongptrw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — handle of the window. Where you get it: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `int` | 32-bit integer (can be negative) |
| `LONG_PTR` | Integer the same size as a pointer (64-bit on 64-bit Windows) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

The requested value. On failure 0, then check `GetLastError()` (see the pitfall above).

## Example

```c
LONG_PTR style = GetWindowLongPtrW(hwnd, GWL_STYLE);
if (style & WS_VISIBLE) { /* visible */ }
```


## Malicious usage

**Attacker view** — **Technique — preparing window subclassing.** An attacker reads `GWLP_WNDPROC` of another program's window, saves the original WndProc, then replaces it with their own function via SetWindowLongPtrW. Every message passes through them — a keylogging pattern (it works inside your own process, so it is usually paired with injection).

**Defender view** — EDR can watch an unknown DLL calling `GetWindowLongPtrW`/`SetWindowLongPtrW` with `GWLP_WNDPROC`.

Defense — Prevent process injection first (EDR, code-signing checks). Subclassing itself is a normal UI technique, so judge it in context.
