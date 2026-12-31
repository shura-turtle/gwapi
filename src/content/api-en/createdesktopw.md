---
name: CreateDesktopW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Creates a new desktop. A desktop is like a desk where windows sit —
  a normal user only sees the "Default" desktop, but just as Winlogon uses
  a separate desktop for the login screen, you can build your own separate
  desktop. On creation, the calling thread is automatically moved onto
  the new desktop.
why_use: >-
  Used for secure password-entry screens, kiosk mode, and work isolated
  from keyloggers. Programs on another desktop cannot see this desktop's
  windows, nor send them messages.
related: [OpenDesktopW, SetThreadDesktop, GetThreadDesktop, CreateWindowStationW]
pitfalls:
  - "As soon as it is created, the calling thread lands on the new desktop. Save the original desktop with GetThreadDesktop first and plan to switch back with SetThreadDesktop — otherwise your windows end up somewhere invisible."
  - "Desktop names are case-insensitive and cannot contain a backslash (\\). If a desktop with that name already exists, it opens the existing one instead of creating a new one."
  - "Close it with CloseDesktop when done (not CloseHandle). A desktop in use by a thread cannot be closed."
  - "The new desktop is created inside the current window station. To create one in another window station, switch with SetProcessWindowStation first."
keywords: [create desktop, new desktop, HDESK, secure desktop, DESKTOP_CREATEWINDOW]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK CreateDesktopW(
  LPCWSTR               lpszDesktop,
  LPCWSTR               lpszDevice,
  DEVMODEW             *pDevmode,
  DWORD                 dwFlags,
  ACCESS_MASK           dwDesiredAccess,
  LPSECURITY_ATTRIBUTES lpsa
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszDesktop | <span class="sal sal-in">[in]</span> | LPCWSTR | Desktop name (e.g. `L"MyDesktop"`). Case-insensitive, no backslashes |
| lpszDevice | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Normally `NULL`. Only supplied to name a display device |
| pDevmode | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | DEVMODEW* | Normally `NULL`. Only supplied to set a display mode (resolution, etc.) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` or `DF_ALLOWOTHERACCOUNTHOOK` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | What access to request — `DESKTOP_*` access rights (table below) |
| lpsa | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security settings + whether the handle is inherited by child processes. Normally `NULL` |

## Values

**[dwFlags, dwDesiredAccess (DESKTOP_*), generic rights values →](/gwapi/en/api/createdesktopw/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **Return `HDESK`** — a handle to the desktop. Type: desktop handle. Close it with `CloseDesktop` when done — not `CloseHandle`.
- **Types cannot be mixed** — passing a window station handle where a desktop is expected fails.
- Access needed: you only get the DESKTOP_* rights requested in `dwDesiredAccess`. Anything not requested cannot be done.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDESK` | The type name for a desktop handle |
| `ACCESS_MASK` | A 32-bit number bundling access rights (same size as DWORD) |
| `LPCWSTR` | Address of a Unicode string (W = wide). The API only reads it |
| **Desktop** | A separate desk where windows sit. Only one is visible at a time, and only the visible desktop receives input |
| **Window station** | A room containing desktops. Every desktop lives in a window station |
| **Access rights** | The permissions requested when taking a handle |
| **Hook** | A way to intercept and watch window messages / keyboard input |
| **NULL** | The value 0, meaning "nothing / not supplied" |

## Return value

An `HDESK` handle on success, with the calling thread moved onto that desktop. If the name already exists, a handle to the existing desktop. `NULL` on failure — most often access denied (`ERROR_ACCESS_DENIED` 5).

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hOld = GetThreadDesktop(GetCurrentThreadId());  /* save the original desktop */
HDESK hNew = CreateDesktopW(L"MyDesktop", NULL, NULL, 0,
                            DESKTOP_CREATEWINDOW | DESKTOP_SWITCHDESKTOP |
                            DESKTOP_ENUMERATE | DESKTOP_READOBJECTS |
                            DESKTOP_WRITEOBJECTS, NULL);
if (!hNew) { printf("fail: %lu\n", GetLastError()); return 1; }
/* this thread is now on MyDesktop — windows can be created */
/* ... work done ... */
SetThreadDesktop(hOld);      /* back to the original desktop (before any windows) */
CloseDesktop(hNew);
```
