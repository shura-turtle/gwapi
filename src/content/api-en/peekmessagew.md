---
name: PeekMessageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets a message like GetMessageW, but does not wait if none has arrived yet — it returns immediately. Used in programs that must keep moving constantly, like games.
why_use: >-
  A game loop must keep drawing frames even when no message arrives. If you want to <b>just check without waiting</b>, use this API.
related: [GetMessageW, TranslateMessage, DispatchMessageW]
pitfalls:
  - "If you do not include `PM_REMOVE`, the message stays in the queue and you keep getting the same one over and over."
keywords: [peek message, PeekMessageA, game loop, check message]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PeekMessageW(
  LPMSG lpMsg,
  HWND  hWnd,
  UINT  wMsgFilterMin,
  UINT  wMsgFilterMax,
  UINT  wRemoveMsg
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMsg | <span class="sal sal-out">[out]</span> | LPMSG | The `MSG` struct the received message will be put into |
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Normally `NULL` = all of your thread |
| wMsgFilterMin / Max | <span class="sal sal-in">[in]</span> | UINT | Normally 0, 0 = all |
| wRemoveMsg | <span class="sal sal-in">[in]</span> | UINT | `PM_REMOVE` = remove it from the queue, `PM_NOREMOVE` = just look |

## Values

**[wRemoveMsg (PM_*) Values →](/gwapi/en/api/peekmessagew/values/)**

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
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Struct** | A layout collecting related pieces of information. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

Non-zero if there is a message, 0 if there is none. If you get `WM_QUIT`, check `msg.message` and stop the loop.

## Example

```c
MSG msg = {0};
while (msg.message != WM_QUIT) {
    if (PeekMessageW(&msg, NULL, 0, 0, PM_REMOVE)) {
        TranslateMessage(&msg);
        DispatchMessageW(&msg);
    } else {
        /* draw a game frame while there is no message */
    }
}
```
