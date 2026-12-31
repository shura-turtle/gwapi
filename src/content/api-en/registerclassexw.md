---
name: RegisterClassExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Registers a window template (class) with Windows. It is like telling Windows in advance: 'when a window of this template comes, call this WndProc'.
why_use: >-
  CreateWindowExW builds by class name, so <b>the template must be registered first</b>. This step cannot be skipped — it is the very first step in the message loop chain.
related: [CreateWindowExW, DefWindowProcW, LoadCursorW, LoadIconW]
pitfalls:
  - "It fails if `cbSize` is not set to `sizeof(WNDCLASSEXW)`. The most common beginner mistake."
  - "Registering the same class name twice makes the second attempt fail (`ERROR_CLASS_ALREADY_EXISTS`)."
keywords: [register class, window class, RegisterClassExA, WNDCLASSEXW, register template]
last_updated: "2026-12-30"
---

## Prototype

```c
ATOM RegisterClassExW(
  const WNDCLASSEXW *lpwcx
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpwcx | <span class="sal sal-in">[in]</span> | const WNDCLASSEXW * | Struct holding the template details. The most important are `lpfnWndProc` (the function that handles messages) and `lpszClassName` (the name) |

## Values

**[WNDCLASSEXW.style (CS_*) Values →](/gwapi/en/api/registerclassexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `ATOM` | A 16-bit number representing a string — used for window class names |
| **Struct** | A template grouping related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value

On success an ATOM value (non-zero), on failure 0. A wrong `cbSize` or a duplicate name are common causes.

## Example

```c
WNDCLASSEXW wc = {0};
wc.cbSize        = sizeof(wc);
wc.lpfnWndProc   = WndProc;
wc.hInstance     = hInstance;
wc.lpszClassName = L"MyClass";
wc.hCursor       = LoadCursorW(NULL, IDC_ARROW);
if (!RegisterClassExW(&wc)) return 1;
```
