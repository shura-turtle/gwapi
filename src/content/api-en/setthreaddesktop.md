---
name: SetThreadDesktop
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Assigns a desktop to the calling thread. After that, windows the thread
  creates appear on that desktop. The desktop must be in the
  process's current window station.
why_use: >-
  To create windows on a separate desktop (created with CreateDesktopW),
  you must first move the thread to that desktop.
  Also used when services want to show a window on the user desktop.
related: [GetThreadDesktop, CreateDesktopW, OpenDesktopW, SetProcessWindowStation]
pitfalls:
  - "The most important rule — if the calling thread has any window or hook, this API fails (except reassigning the current desktop). So move at the very start of the thread, before creating windows. To move a thread that already created windows, start a new thread."
  - "The desktop must be in the process's current window station. For a desktop in another window station, change with SetProcessWindowStation first."
  - "This only moves the thread — the visible desktop does not change. To make the user see it, call SwitchDesktop separately."
  - "Save the original desktop first with GetThreadDesktop. Without saving it, getting back is hard."
keywords: [set thread desktop, change thread desktop, HDESK, desktop assign, before creating windows]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetThreadDesktop(
  HDESK hDesktop
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDesktop | <span class="sal sal-in">[in]</span> | HDESK | Handle of the desktop to assign to the thread. Where it comes from: CreateDesktopW, OpenDesktopW, OpenInputDesktop, GetThreadDesktop |

## Values

**[DESKTOP_* access rights the hDesktop handle should have Values →](/gwapi/en/api/setthreaddesktop/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hDesktop`** — handle of the desktop. Type: desktop handle. Where it comes from: CreateDesktopW / OpenDesktopW / GetThreadDesktop.
- **How to close depends on where it came from** — one from Create/Open is closed with `CloseDesktop`; one from GetThreadDesktop must not be closed. A desktop in use by a thread cannot be closed.
- **Types cannot be mixed** — passing a window station handle here fails with an error.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDESK` | Type name for a desktop handle |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Thread** | One path of execution inside a process. Each thread has its own desktop |
| **Desktop** | A separate desk surface where windows live |
| **Window station** | A room containing desktops. A process is attached to only one window station |
| **Hook** | A way to intercept and watch window messages / input. If a hook exists, the desktop cannot be changed |
| **NULL** | The value 0, meaning nothing/not provided |

## Return value

On success `TRUE` — windows created afterwards appear on the new desktop. On failure `FALSE` — most commonly the thread has a window/hook, or the desktop is in another window station.

## Example

```c
#include <windows.h>
#include <stdio.h>

/* assume this thread has no windows/hooks yet */
HDESK hOld = GetThreadDesktop(GetCurrentThreadId());
HDESK hNew = OpenDesktopW(L"MyDesktop", 0, FALSE,
                          DESKTOP_CREATEWINDOW | DESKTOP_WRITEOBJECTS |
                          DESKTOP_READOBJECTS);
if (!hNew) { printf("open fail: %lu\n", GetLastError()); return 1; }

if (!SetThreadDesktop(hNew)) {
    printf("set fail: %lu\n", GetLastError());  /* fails here if a window exists */
    return 1;
}
/* ... create windows on this desktop ... */
SetThreadDesktop(hOld);   /* can move back only after destroying the windows */
CloseDesktop(hNew);
```
