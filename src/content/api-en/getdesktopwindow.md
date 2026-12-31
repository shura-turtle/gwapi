---
name: GetDesktopWindow
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets the handle of the window that represents the whole desktop. The root of all windows.
why_use: >-
  Needed to measure the screen, or to <b>draw on the desktop (with GetDC)</b>.
related: [GetDC, EnumWindows, FindWindowW]
pitfalls:
  - "Never DestroyWindow / CloseHandle this handle — Windows owns it."
  - "Do not hide or move the desktop window."
keywords: [desktop window, screen handle]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetDesktopWindow(void);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `SM_CXSCREEN` | `0` | Screen width (ask with GetSystemMetrics) |
| `SM_CYSCREEN` | `1` | Screen height (ask with GetSystemMetrics) |

## Terms

| Term | Explanation |
|---|---|
| `HWND` | Handle of a window. Not the window itself — a number shown to Windows |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Handle of the desktop window.

## Example

```c
HWND desktop = GetDesktopWindow();
RECT rc;
GetWindowRect(desktop, &rc); /* screen size */
```


## Malicious usage

**Attacker view** — **Technique — screen capture / overlay setup.** Spyware takes a DC from the desktop handle and screenshots the screen (BitBlt). Overlay malware measures the desktop to cover it fully with a fake window.

**Defender view** — An unknown process repeatedly BitBlt-ing from the desktop DC suggests screen capture.

Defense — Monitor screen-capture behavior with EDR and do not grant screen-recording access to unknown programs.
