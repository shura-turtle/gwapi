---
name: DefWindowProcW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Hands messages you do not want to handle over to Windows itself to handle. It does the normal jobs such as closing the window and changing its size.
why_use: >-
  Inside a WndProc you do not need to handle every message yourself. <b>If it is a message you do not know, send it to this one</b> — if you do not, the window will end up unable to close or move.
related: [CreateWindowExW, RegisterClassExW, DispatchMessageW]
pitfalls:
  - "If you handle `WM_CLOSE` yourself and do not call DefWindowProcW, the window tends to remain without closing. If you want it closed, you have to call DestroyWindow yourself."
keywords: [default window proc, DefWindowProcA, WndProc, handle message]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT DefWindowProcW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window that received the message |
| Msg | <span class="sal sal-in">[in]</span> | UINT | The message type. For example `WM_CLOSE`, `WM_PAINT` |
| wParam | <span class="sal sal-in">[in]</span> | WPARAM | The first data that comes with the message |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | The second data that comes with the message |






## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hWnd`** — a window handle. Where you get it: CreateWindowExW / FindWindowW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| `UINT` | A 32-bit unsigned integer |
| `WPARAM` | The first data number that comes with a window message. Its meaning depends on the message type |
| `LPARAM` | The second data number/address that comes with a window message. Its meaning depends on the message |
| `LRESULT` | The answer number returned by a window procedure |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Returns a result that depends on the message. The WndProc just returns this value onward.

## Example

```c
LRESULT CALLBACK WndProc(HWND hwnd, UINT msg,
                         WPARAM w, LPARAM l) {
    switch (msg) {
    case WM_DESTROY:
        PostQuitMessage(0);
        return 0;
    }
    return DefWindowProcW(hwnd, msg, w, l);
}
```
