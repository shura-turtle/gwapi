---
name: GetGuiResources
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Counts the GUI objects (GDI drawing objects and USER window objects)
  a process is using.
why_use: >-
  Used to find GDI/USER object leaks. If pens, brushes, bitmaps, and windows
  are created and not destroyed again, the count climbs until eventually
  new windows cannot open and drawing fails.
related: [GetProcessHandleCount, DeleteObject, DestroyWindow]
pitfalls:
  - "The peak (highest reached) values are only available from Windows 7. On older Windows they return 0."
  - "Returning 0 does not always mean failure — it really could be 0. If in doubt, call SetLastError(0) before the call and check GetLastError afterwards."
keywords: [gdi, user objects, gui resources, leak, gdi count]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetGuiResources(
  HANDLE hProcess,
  DWORD  uiFlags
);
```

Linking requires `user32.lib`.

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process. It must have `PROCESS_QUERY_INFORMATION` (`0x0400`) access. For your own process, `GetCurrentProcess()` |
| uiFlags | <span class="sal sal-in">[in]</span> | DWORD | Selects which type to count. See the table below |

## Values

### uiFlags — type to count

| Value name | Value | Meaning |
|---|---|---|
| `GR_GDIOBJECTS` | `0` | Number of GDI objects currently in use (pen, brush, font, bitmap, DC, etc.) |
| `GR_USEROBJECTS` | `1` | Number of USER objects currently in use (window, menu, cursor, hook, etc.) |
| `GR_GDIOBJECTS_PEAK` | `2` | Highest number of GDI objects reached (Windows 7+) |
| `GR_USEROBJECTS_PEAK` | `4` | Highest number of USER objects reached (Windows 7+) |

One call gives one type — call it four times if you want all four.
The GDI/USER object limit per process is normally about 10,000 each.

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "use this one" |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295) |
| **GDI object** | Objects used for drawing — pen (drawing lines), brush (filling color), font, bitmap (image), etc. Delete them with DeleteObject after use |
| **USER object** | Objects of the window system — window, menu, cursor (mouse pointer), etc. |
| **Peak** | The highest value reached up to now |

## Return value

The count of the selected type. On failure it returns `0`, with
the reason in `GetLastError()`.

## Example

```c
#include <windows.h>
#include <stdio.h>
/* link: user32.lib */

int main(void) {
    HANDLE h = GetCurrentProcess();
    printf("GDI  = %lu (peak %lu)\n",
           GetGuiResources(h, GR_GDIOBJECTS),
           GetGuiResources(h, GR_GDIOBJECTS_PEAK));
    printf("USER = %lu (peak %lu)\n",
           GetGuiResources(h, GR_USEROBJECTS),
           GetGuiResources(h, GR_USEROBJECTS_PEAK));
    return 0;
}
```
