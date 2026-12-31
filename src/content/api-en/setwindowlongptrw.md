---
name: SetWindowLongPtrW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Changes a window's style, replaces its WndProc (subclassing), or stores your own data in it.
why_use: >-
  To change an existing window's style, or to <b>intercept and tweak a control's behavior (subclassing)</b>, this is the way.
related: [GetWindowLongPtrW, CreateWindowExW, DefWindowProcW]
pitfalls:
  - "After changing style, call `SetWindowPos` with `SWP_FRAMECHANGED` for it to take effect."
  - "When subclassing, save the original WndProc and forward messages to it, or the window breaks. You cannot subclass another thread/process's window."
keywords: [subclass, change style, store GWLP_USERDATA]
last_updated: "2026-12-31"
---

## Prototype

```c
LONG_PTR SetWindowLongPtrW(
  HWND     hWnd,
  int      nIndex,
  LONG_PTR dwNewLong
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to change |
| nIndex | <span class="sal sal-in">[in]</span> | int | Which value to change, e.g. `GWL_STYLE`, `GWLP_WNDPROC`, `GWLP_USERDATA` |
| dwNewLong | <span class="sal sal-in">[in]</span> | LONG_PTR | The new value |

## Values

**[nIndex (GWL_*/GWLP_*) Values →](/gwapi/en/api/setwindowlongptrw/values/)**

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

Returns the previous value. On failure 0, then check `GetLastError()`.

## Example

```c
/* Store my data pointer inside the window */
SetWindowLongPtrW(hwnd, GWLP_USERDATA, (LONG_PTR)myData);
```


## Malicious usage

**Attacker view** — **Technique — eavesdropping via subclassing.** An injected DLL replaces `GWLP_WNDPROC` with its own function and sees every keyboard/message event for that window. Banking trojans watched browser windows this way.

**Defender view** — An unknown module swapping a WndProc is visible in EDR API telemetry.

Defense — Preventing injection is the main defense. Subclassing inside your own app is normal.
