---
name: ReleaseDC
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gives back a DC obtained with GetDC. It is the rule that whatever you take, you must give back.
why_use: >-
  A DC is a limited resource. <b>If you do not give it back it leaks, and</b> over time windows can no longer be drawn.
related: [GetDC, BeginPaint, EndPaint]
pitfalls:
  - "Do not give back a BeginPaint DC with this — use EndPaint."
keywords: [release dc, give back DC, release device context]
last_updated: "2026-12-30"
---

## Prototype

```c
int ReleaseDC(
  HWND hWnd,
  HDC  hDC
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window given to GetDC |
| hDC | <span class="sal sal-in">[in]</span> | HDC | The DC to give back |







## Terms

### Handle details

A handle is a handle given by Windows — not the object itself. On this page —

- **`hWnd`** — handle of the window. Where it comes from: CreateWindowExW / FindWindowW. Required access: only within the access requested when opening.
- **`hDC`** — handle of the object. Where it comes from: the corresponding create/open API. Required access: only within the access requested when opening.
- **Types cannot be mixed** — passing a file handle where a process is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it after use — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| `HDC` | Handle of a device context for drawing — the drawing surface on screen/printer |
| `int` | 32-bit integer (can be negative) |

## Return value

1 if released, 0 if not yet released. Usually there is no need to check.

## Example

```c
HDC hdc = GetDC(hwnd);
/* ... draw ... */
ReleaseDC(hwnd, hdc);
```
