---
name: GetMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Waits for and takes one message meant for your program. If no message has arrived yet, it just stops and waits right here, without eating CPU. It is the heartbeat of a window program.
why_use: >-
  A window program lives on messages — clicks, key presses, closing, all of them are messages. Without the <b>GetMessageW → TranslateMessage → DispatchMessageW</b> loop, the window reacts to nothing.
related: [TranslateMessage, DispatchMessageW, PeekMessageW, PostQuitMessage]
pitfalls:
  - "A return of -1 means error, 0 means `WM_QUIT` (the program should close). If you just write `while (GetMessageW(...))`, the loop will spin forever when an error occurs."
keywords: [message loop, GetMessageA, WM_QUIT, wait for message]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetMessageW(
  LPMSG lpMsg,
  HWND  hWnd,
  UINT  wMsgFilterMin,
  UINT  wMsgFilterMax
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-out">[out]</span> | LPMSG | The `MSG` struct the received message is put into |
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Take only this window's messages? Normally `NULL` = all of your thread's messages |
| wMsgFilterMin / Max | <span class="sal sal-in">[in]</span> | UINT | If you want to filter by message type. Normally 0, 0 = take everything |

## Values

**[Return value, main WM_* messages Values →](/gwapi/en/api/getmessagew/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hWnd`** — a thread handle. Where you get it: CreateThread / OpenThread (NtOpenThread for NT). Rights needed: only within the THREAD_* access you asked for.
- **Types can't be mixed** — giving a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type won't work.
- Close it when you're done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | The handle of a window. Not the window itself — a number you show Windows |
| `UINT` | A 32-bit unsigned integer |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `int` | A 32-bit integer (can be negative) |
| **Struct** | A shape that groups related pieces of information together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **NULL** | The value 0, meaning nothing / not given. For a pointer, it points nowhere |

## Return value

A non-zero value for a normal message, 0 for `WM_QUIT`, -1 on error. That's why you have to check for -1 too.

## Example

```c
MSG msg;
int r;
while ((r = GetMessageW(&msg, NULL, 0, 0)) != 0) {
    if (r == -1) break;          /* error */
    TranslateMessage(&msg);
    DispatchMessageW(&msg);
}
return (int)msg.wParam;
```
