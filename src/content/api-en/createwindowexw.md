---
name: CreateWindowExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Creates an actual window. Buttons, text boxes, your own main window — they are all born through this API. But the window's design (its class) has to be registered first.
why_use: >-
  A Windows program is built out of windows. Register the design with <b>RegisterClassExW</b>, create the real thing with this API, then bring it to life with a message loop.
related: [RegisterClassExW, ShowWindow, DestroyWindow, DefWindowProcW]
pitfalls:
  - "Just creating it does not make the window appear yet. If `WS_VISIBLE` is not included, you have to call ShowWindow as well."
  - "If the class name is wrong, or RegisterClassExW has not been done yet, it returns `NULL`."
keywords: [create window, CreateWindowExA, HWND, new window]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND CreateWindowExW(
  DWORD     dwExStyle,
  LPCWSTR   lpClassName,
  LPCWSTR   lpWindowName,
  DWORD     dwStyle,
  int       X,
  int       Y,
  int       nWidth,
  int       nHeight,
  HWND      hWndParent,
  HMENU     hMenu,
  HINSTANCE hInstance,
  LPVOID    lpParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwExStyle | <span class="sal sal-in">[in]</span> | DWORD | Extra style. Normally 0. For example `WS_EX_TOPMOST` = always on top |
| lpClassName | <span class="sal sal-in">[in]</span> | LPCWSTR | The registered class name. Or a built-in class such as `L"BUTTON"` |
| lpWindowName | <span class="sal sal-in">[in]</span> | LPCWSTR | The window title text |
| dwStyle | <span class="sal sal-in">[in]</span> | DWORD | The style. For a main window, `WS_OVERLAPPEDWINDOW` |
| X / Y | <span class="sal sal-in">[in]</span> | int | Where it appears. With `CW_USEDEFAULT`, Windows chooses |
| nWidth / nHeight | <span class="sal sal-in">[in]</span> | int | Width / height (pixels) |
| hWndParent | <span class="sal sal-in">[in]</span> | HWND | The parent window. `NULL` for a main window |
| hMenu | <span class="sal sal-in">[in]</span> | HMENU | A menu, or the ID of a child control |
| hInstance | <span class="sal sal-in">[in]</span> | HINSTANCE | The program's instance handle (obtained from WinMain) |
| lpParam | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Data you want to send along with `WM_CREATE`. Normally `NULL` |

## Values

**[dwStyle (WS_*), dwExStyle Values →](/gwapi/en/api/createwindowexw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hWndParent`** — a window handle. Where you get it: CreateWindowExW / FindWindowW. Access needed: only within the access requested when it was opened.
- **`hMenu`** — a handle to an object. Where you get it: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **`hInstance`** — a handle to an object. Where you get it: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must be terminated with `\0` |
| `int` | A 32-bit integer (can be negative) |
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| `HMENU` | A menu handle |
| `HINSTANCE` | The handle of a program/DLL — the same thing as HMODULE |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

On success, a window handle (`HWND`); on failure, `NULL`. The most common causes are a wrong class name, or returning -1 for `WM_CREATE` inside the WndProc.

## Example

```c
HWND hwnd = CreateWindowExW(0, L"MyClass", L"My Window",
    WS_OVERLAPPEDWINDOW, CW_USEDEFAULT, CW_USEDEFAULT,
    800, 600, NULL, NULL, hInstance, NULL);
if (!hwnd) return 1;
ShowWindow(hwnd, SW_SHOW);
```
