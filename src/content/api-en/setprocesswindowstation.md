---
name: SetProcessWindowStation
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Attaches the calling process to a window station. After that,
  the process can use the desktops, clipboard, and global atoms
  inside that window station. The window station must be
  in the current session.
why_use: >-
  A service opens WinSta0 and attaches to it before it can create windows
  on the user desktop. Or it is used when you create a separate window station
  and want to isolate a program inside it.
related: [GetProcessWindowStation, OpenWindowStationW, CreateWindowStationW, SetThreadDesktop]
pitfalls:
  - "The window station must be in the current session. You cannot attach to another session's WinSta0."
  - "Save the original window station first with GetProcessWindowStation. When done, reattach to it — otherwise the process is left in the wrong room."
  - "Attaching does not automatically change the thread's desktop. To change the desktop too, you must also call OpenDesktopW + SetThreadDesktop (before the thread has any windows/hooks)."
  - "A service opening a window on the interactive desktop (WinSta0\\Default) is a security risk — a user program can send messages to that window and attack the service. If possible, use the approach of starting a separate process in the user session."
keywords: [set process window station, attach window station, HWINSTA, attach WinSta0, service desktop]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetProcessWindowStation(
  HWINSTA hWinSta
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWinSta | <span class="sal sal-in">[in]</span> | HWINSTA | Handle of the window station to attach the process to. Where it comes from: CreateWindowStationW, OpenWindowStationW, GetProcessWindowStation |

## Values

**[WINSTA_* access rights the hWinSta handle should have Values →](/gwapi/en/api/setprocesswindowstation/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hWinSta`** — handle of the window station. Type: window station handle. Where it comes from: CreateWindowStationW / OpenWindowStationW / GetProcessWindowStation.
- **How to close depends on where it came from** — one from Create/Open is closed with `CloseWindowStation`; one from GetProcessWindowStation must not be closed.
- **Types cannot be mixed** — passing a desktop handle here fails with an error.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWINSTA` | Type name for a window station handle |
| `BOOL` | True/false value. `TRUE` = success, `FALSE` = failure |
| **Window station** | A room containing desktops + clipboard + global atoms. A process is attached to only one |
| **Desktop** | The desk surface where windows live. It is inside a window station |
| **Session** | A separate room for one logon. A window station exists in only one session |
| **NULL** | The value 0, meaning nothing/not provided |

## Return value

On success `TRUE` — the process is attached to the new window station. On failure `FALSE` — most commonly the window station is in another session, or the handle is wrong.

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hOld = GetProcessWindowStation();  /* save the original (do not close) */
HWINSTA hWinSta = OpenWindowStationW(L"WinSta0", FALSE, WINSTA_ALL_ACCESS);
if (!hWinSta) { printf("open fail: %lu\n", GetLastError()); return 1; }

if (!SetProcessWindowStation(hWinSta)) {
    printf("set fail: %lu\n", GetLastError());
    return 1;
}
/* ... now you can open a desktop inside WinSta0 ... */
SetProcessWindowStation(hOld);   /* reattach to the original */
CloseWindowStation(hWinSta);
```
