---
name: FindWindowW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Finds a window handle by class name or title. This is the starting point for finding another program's window.
why_use: >-
  Used to check whether Notepad is open, or to find a game window. <b>If you don't know the HWND yet, find it with this first</b>.
related: [GetWindowTextW, GetForegroundWindow, EnumWindows, IsWindow]
pitfalls:
  - "The title must match exactly, character for character. For programs whose title changes, searching by class name is more reliable."
  - "If many windows match, which one you get back is not guaranteed. Use EnumWindows if you need them all."
keywords: [find window, FindWindowA, HWND]
last_updated: "2026-12-30"
---

## Prototype

```c
HWND FindWindowW(
  LPCWSTR lpClassName,
  LPCWSTR lpWindowName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpClassName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Class name. Use `NULL` if you don't know it |
| lpWindowName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Exact title text. Use `NULL` if you don't know it |





## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `HWND` | Handle of a window. Not the window itself — a number that refers to it in Windows |
| **NULL** | The value 0, meaning nothing / not provided. For a pointer, it points nowhere |

## Return value

The HWND if found, `NULL` if not.

## Example

```c
HWND h = FindWindowW(L"Notepad", NULL);
if (h) printf("Notepad is open\n");
```
