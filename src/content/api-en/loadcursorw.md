---
name: LoadCursorW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets a mouse cursor shape. You can get Windows' ready-made cursors such as the arrow, the pointing hand, and the waiting hourglass.
why_use: >-
  When registering a window class you set the cursor shape. <b>`IDC_ARROW`, the normal arrow,</b> is the most used.
related: [RegisterClassExW, LoadIconW, CreateWindowExW]
pitfalls:
  - "With `hInstance` as `NULL` and an `IDC_*` value, you get a ready-made Windows cursor. For your own resource, pass the instance."
keywords: [load cursor, LoadCursorA, mouse cursor, IDC_ARROW, arrow]
last_updated: "2026-12-30"
---

## Prototype

```c
HCURSOR LoadCursorW(
  HINSTANCE hInstance,
  LPCWSTR   lpCursorName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> | HINSTANCE | Module containing the resource. `NULL` for a ready-made cursor |
| lpCursorName | <span class="sal sal-in">[in]</span> | LPCWSTR | Cursor name. For ready-made ones, `IDC_ARROW`, `IDC_HAND`, `IDC_WAIT` |

## Values

**[lpCursorName (IDC_*) Values →](/gwapi/en/api/loadcursorw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hInstance`** — handle to a DLL/module. Obtained from: LoadLibraryW / GetModuleHandleW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINSTANCE` | Handle to a program/DLL — the same as HMODULE |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, a cursor handle; on failure, `NULL`. Ready-made cursors do not need to be destroyed with DestroyCursor.

## Example

```c
wc.hCursor = LoadCursorW(NULL, IDC_ARROW);
```
