---
name: SendMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Sends a message to a window and waits until the other side has handled it. The result is also obtained immediately. The opposite of PostMessageW.
why_use: >-
  Used for work where <b>the result is needed immediately</b>, such as making a button click or getting textbox text.
related: [PostMessageW, DispatchMessageW, SetWindowTextW]
pitfalls:
  - "If you send to another thread's window and the other side is waiting back on you, a <b>deadlock</b> occurs and both stop. If unsure, use PostMessageW."
keywords: [send message, SendMessageA, sync message, send and wait for message]
last_updated: "2026-12-30"
---

## Prototype

```c
LRESULT SendMessageW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Window that will receive it |
| Msg | <span class="sal sal-in">[in]</span> | UINT | Message type. For example `WM_SETTEXT`, `BM_CLICK` |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | Two pieces of data to send along |

## Values

**[Msg (WM_*) Values →](/gwapi/en/api/sendmessagew/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required access: only within the access requested when opening.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `UINT` | 32-bit unsigned integer |
| `WPARAM` | First data number accompanying a window message. Its meaning depends on the message type |
| `LPARAM` | Second data number/address accompanying a window message. Its meaning depends on the message |
| `LRESULT` | Result number returned by the window procedure |

## Return value

The value returned by the WndProc. It depends on the message.

## Example

```c
/* Make the button click from the program */
SendMessageW(hButton, BM_CLICK, 0, 0);
```
