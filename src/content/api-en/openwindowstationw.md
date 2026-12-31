---
name: OpenWindowStationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Opens an existing window station by name and gets a handle
  to it. The most commonly used is “WinSta0” — the logged-on user's
  interactive window station; the visible desktop lives inside it.
why_use: >-
  If a service wants to show a window from session 0 on a desktop inside the user's WinSta0,
  it first opens the window station with this API, attaches with SetProcessWindowStation,
  and only then opens the desktop.
related: [CreateWindowStationW, GetProcessWindowStation, SetProcessWindowStation, OpenDesktopW]
pitfalls:
  - "You can only open a window station in the current session. Another session's WinSta0 cannot be opened directly with this API — to start a process in that session you need WTSQueryUserToken + CreateProcessAsUserW."
  - "Opening it does not attach the process to that window station. Call SetProcessWindowStation separately to attach."
  - "Close it with CloseWindowStation when done (not CloseHandle). Do not close one obtained from GetProcessWindowStation."
  - "Permission to open WinSta0 normally belongs only to the logged-on user and SYSTEM. Opening it from another account gives ERROR_ACCESS_DENIED (5)."
keywords: [open window station, WinSta0, HWINSTA, interactive window station]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA OpenWindowStationW(
  LPCWSTR     lpszWinSta,
  BOOL        fInherit,
  ACCESS_MASK dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszWinSta | <span class="sal sal-in">[in]</span> | LPCWSTR | Name of the window station to open (e.g. `L"WinSta0"`). Case-insensitive |
| fInherit | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass this handle on to a child process. Normally `FALSE` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | What permissions you are requesting — `WINSTA_*` access rights (table below) |

## Values

**[dwDesiredAccess (WINSTA_*) Values →](/gwapi/en/api/openwindowstationw/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **Return `HWINSTA`** — a window station handle. Type: window station handle. Close it with `CloseWindowStation` when done — not `CloseHandle`.
- **Types cannot be mixed** — passing a desktop handle where a window station handle is expected fails with an error.
- Required rights: you only get the WINSTA_* rights requested in `dwDesiredAccess`.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWINSTA` | The type name for a window station handle |
| `ACCESS_MASK` | A 32-bit number holding a set of access rights |
| `BOOL` | A true/false value. `TRUE` = true, `FALSE` = false |
| **Window station** | A room containing desktops + the clipboard + global atoms |
| **WinSta0** | The name of the logged-on user's interactive window station |
| **Session** | A separate room for one logon. A window station exists only within one session |
| **NULL** | The value 0, meaning nothing / not supplied |

## Return value

An `HWINSTA` handle on success. `NULL` on failure — `ERROR_FILE_NOT_FOUND` (2) if it does not exist, `ERROR_ACCESS_DENIED` (5) if access is refused.

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hWinSta = OpenWindowStationW(L"WinSta0", FALSE,
                                     WINSTA_ENUMDESKTOPS |
                                     WINSTA_READATTRIBUTES);
if (!hWinSta) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... EnumDesktopsW(hWinSta, ...) ... */
CloseWindowStation(hWinSta);
```
