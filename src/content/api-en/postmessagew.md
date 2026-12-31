---
name: PostMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Posts a message to a window, like dropping it in a mailbox. It returns immediately after posting and does not wait until the other side has handled it.
why_use: >-
  Used when you want to notify another thread / window. <b>Since it does not wait, deadlock is less likely</b> — it is a safer choice than SendMessageW.
related: [SendMessageW, GetMessageW, PostQuitMessage]
pitfalls:
  - "Be careful when sending a pointer in `lParam` — your data may disappear before the other side reads it. Put it on the heap and use a pattern where the other side frees it."
  - "It can fail if the queue is full (`ERROR_NOT_ENOUGH_QUOTA`)."
keywords: [post message, PostMessageA, async message, send message]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PostMessageW(
  HWND   hWnd,
  UINT   Msg,
  WPARAM wParam,
  LPARAM lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The receiving window. `HWND_BROADCAST` sends to all of them |
| Msg | <span class="sal sal-in">[in]</span> | UINT | Message type. For your own, start from `WM_APP` |
| wParam / lParam | <span class="sal sal-in">[in]</span> | WPARAM / LPARAM | Two pieces of data to send along with it |

## Values

**[Msg (WM_*) Values →](/gwapi/en/api/postmessagew/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hWnd`** — a window handle. Where it comes from: CreateWindowExW / FindWindowW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | A handle to a window. It is not the window itself — it is a number that identifies it to Windows |
| `UINT` | A 32-bit unsigned integer |
| `WPARAM` | The first data value accompanying a window message. Its meaning depends on the message type |
| `LPARAM` | The second data value/address accompanying a window message. Its meaning depends on the message |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero if it could be put in the queue, 0 on failure. This only means 'posted', not 'handled'.

## Example

```c
/* notify the main window from another thread */
PostMessageW(hwnd, WM_APP + 1, 0, 0);
```
