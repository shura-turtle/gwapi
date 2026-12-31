---
name: GetDC
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets a handle (device context, DC) for drawing on a window. All text and drawing is done through a DC.
why_use: >-
  Used when you want to draw immediately, outside `WM_PAINT`. <b>After taking it, give it back with ReleaseDC</b> — if you don't, DCs run out and other programs may become unable to draw too.
related: [ReleaseDC, BeginPaint, EndPaint]
pitfalls:
  - "If you take it with GetDC, <b>give it back with ReleaseDC</b>; if you take it with BeginPaint, give it back with EndPaint. Mixing up the pairs causes problems."
  - "Passing `NULL` for `hWnd` gives the DC of the whole screen."
keywords: [get dc, device context, drawing, HDC]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC GetDC(
  HWND hWnd
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HWND | Window to draw on. `NULL` means the whole screen |





## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hWnd`** — handle of the window. Obtained from: CreateWindowExW / FindWindowW. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that refers to it in Windows |
| `HDC` | Handle of a device context for drawing — the place you draw on screen/printer |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

The HDC on success, `NULL` on failure.

## Example

```c
HDC hdc = GetDC(hwnd);
TextOutW(hdc, 10, 10, L"Hello", 5);
ReleaseDC(hwnd, hdc);   /* don't forget to give it back */
```
