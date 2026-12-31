---
name: BeginPaint
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets a DC for drawing when a `WM_PAINT` message arrives. It also tells you
  in `PAINTSTRUCT` which areas need redrawing.
why_use: >-
  This is the normal path for redrawing a window. <b>Call it only inside
  `WM_PAINT`</b>, and close with EndPaint afterwards.
related: [EndPaint, GetDC, ReleaseDC, UpdateWindow]
pitfalls:
  - "Cannot be called outside `WM_PAINT`. To draw at other times, use GetDC."
  - "If you don't call EndPaint, Windows keeps sending `WM_PAINT` over and over and burns CPU."
keywords: [begin paint, WM_PAINT, start drawing, PAINTSTRUCT]
last_updated: "2026-12-30"
---

## Prototype

```c
HDC BeginPaint(
  HWND          hWnd,
  LPPAINTSTRUCT lpPaint
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | The window to draw |
| lpPaint | <span class="sal sal-out">[out]</span> | LPPAINTSTRUCT | Struct that receives information such as the area to draw (`rcPaint`) |

## Terms

### Handle details

A handle is given by Windows — it is not the object itself. On this page —

- **`hWnd`** — handle of a window. Obtained from: CreateWindowExW / FindWindowW. Required access: only within the access requested when opening it.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, different types don't work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Meaning |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number that identifies it to Windows |
| `HDC` | Handle of a device context for drawing — where you draw on screen/printer |
| **Struct** | A layout bundling related information. E.g. PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |
| **NULL** | The value 0 meaning "nothing / not provided". For a pointer, it points nowhere |

## Return value

An HDC for drawing. It can be `NULL` on failure, but that is rare in practice.

## Example

```c
case WM_PAINT: {
    PAINTSTRUCT ps;
    HDC hdc = BeginPaint(hwnd, &ps);
    TextOutW(hdc, 10, 10, L"Hello", 5);
    EndPaint(hwnd, &ps);
    return 0;
}
```
