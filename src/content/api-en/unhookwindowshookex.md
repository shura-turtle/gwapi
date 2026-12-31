---
name: UnhookWindowsHookEx
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Removes an installed hook. You must remove it before the program closes.
why_use: >-
  A hook affects the whole system. <b>If the program closes without removing it</b>, Windows cleans up after you, but removing it yourself is the good habit.
related: [SetWindowsHookExW, CallNextHookEx]
pitfalls:
  - "A low-level hook (`WH_KEYBOARD_LL`) only works while a message loop is running. If the loop stops, the hook stops too."
keywords: [unhook, remove hook, stop hook]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnhookWindowsHookEx(
  HHOOK hhk
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hhk | <span class="sal sal-in">[in]</span> | HHOOK | The hook handle returned by SetWindowsHookExW |

## Values

**[idHook (WH_*), callback nCode Values →](/gwapi/en/api/unhookwindowshookex/values/)**

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hhk`** — a window handle. Where it comes from: CreateWindowExW / FindWindowW. Required access: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

Non-zero on success, 0 on failure.

## Example

```c
UnhookWindowsHookEx(hook);
hook = NULL;
```
