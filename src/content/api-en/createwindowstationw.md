---
name: CreateWindowStationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new window station. A window station is a room that holds
  desktops, the clipboard, and global atoms — every process is attached
  to one window station. When a user logs on they get the interactive
  window station called "WinSta0", while services get separate
  non-interactive window stations. As soon as it is created, the calling
  process is attached to that window station.
why_use: >-
  If you want to completely separate a program from the user's
  desktop/clipboard (sandboxing, service isolation), you create a
  separate window station, create a desktop inside it, and run the
  program in there.
related: [OpenWindowStationW, GetProcessWindowStation, SetProcessWindowStation, CreateDesktopW]
pitfalls:
  - "To create one with a name you must be a member of the Administrators group. If you pass NULL/empty as the name, Windows builds a name itself from the logon session number — this is what normal programs do."
  - "If a window station with that name already exists and CWF_CREATE_ONLY is not included, it just opens the existing one. If you want to create a new one only, include CWF_CREATE_ONLY — it will fail if one already exists."
  - "If you pass NULL for lpsa, the window station (and the desktops inside it) get a security descriptor giving every user GENERIC_ALL access — for security, set your own security descriptor."
  - "When you are done, close it with CloseWindowStation (not CloseHandle)."
  - "As soon as it is created, the process is attached to the new window station — save the original window station first with GetProcessWindowStation."
keywords: [create window station, new window station, HWINSTA, WinSta0, WINSTA_CREATEDESKTOP, isolation]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA CreateWindowStationW(
  LPCWSTR               lpwinsta,
  DWORD                 dwFlags,
  ACCESS_MASK           dwDesiredAccess,
  LPSECURITY_ATTRIBUTES lpsa
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpwinsta | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | The window station name. Case-insensitive, and it must not contain a backslash. With `NULL`/empty, Windows builds the name. To give a name you must be an admin |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` or `CWF_CREATE_ONLY` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | What access you are requesting — the `WINSTA_*` access rights (table below) |
| lpsa | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security settings + whether the handle is inherited by child processes. With `NULL`, every user gets GENERIC_ALL (be careful) |

## Values

**[dwFlags, dwDesiredAccess (WINSTA_*), Generic rights Values →](/gwapi/en/api/createwindowstationw/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **Return `HWINSTA`** — a window station handle. Type: window station handle. When you are done, close it with `CloseWindowStation` — not `CloseHandle`.
- **Types cannot be mixed** — passing a desktop handle where a window station is expected gives an error.
- Access needed: you only get the WINSTA_* rights requested in `dwDesiredAccess`.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWINSTA` | The type name for a window station handle |
| `ACCESS_MASK` | A 32-bit number holding a set of access rights |
| **Window station** | A room holding desktops + the clipboard + global atoms. A process is attached to only one |
| **WinSta0** | The name of the logged-on user's interactive window station. The visible desktop is inside it |
| **Desktop** | A desk where windows sit. One window station can contain many desktops |
| **Global atom** | A shared list recording things such as window class names |
| **NULL** | The value 0, meaning nothing / not provided |

## Return value

On success, an `HWINSTA` handle, and the process is attached to that window station. If the name already exists and `CWF_CREATE_ONLY` is not included, you get a handle to the existing one. On failure, `NULL`.

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hOld = GetProcessWindowStation();  /* save the original (do not close it) */
HWINSTA hNew = CreateWindowStationW(NULL, 0, WINSTA_ALL_ACCESS, NULL);
if (!hNew) { printf("fail: %lu\n", GetLastError()); return 1; }
/* the process is now attached to the new window station */
/* ... create a desktop in here with CreateDesktopW ... */
SetProcessWindowStation(hOld);
CloseWindowStation(hNew);
```
