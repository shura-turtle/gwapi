---
name: OpenDesktopW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Opens an existing desktop by name and gets a handle
  to it. CreateDesktopW creates a new one; this opens an existing one —
  for example the normal “Default” desktop or the login screen's
  “Winlogon” desktop.
why_use: >-
  If you want to create a window on another desktop, switch to that desktop
  with SwitchDesktop, or list the windows on it,
  you first get a handle with this API.
related: [CreateDesktopW, SetThreadDesktop, GetThreadDesktop, OpenWindowStationW]
pitfalls:
  - "You can only open a desktop in the current window station. If you want a desktop in another window station, first use OpenWindowStationW + SetProcessWindowStation."
  - "Secure desktops such as the Winlogon desktop do not grant access unless you are SYSTEM — you will get ERROR_ACCESS_DENIED (5)."
  - "Close it with CloseDesktop when done (not CloseHandle). Do not close a handle from GetThreadDesktop — only close one obtained from this API."
  - "Opening it does not move your thread onto that desktop. Call SetThreadDesktop to move there, and SwitchDesktop separately to make it visible."
keywords: [open desktop, Default desktop, Winlogon desktop, HDESK, DESKTOP_SWITCHDESKTOP]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK OpenDesktopW(
  LPCWSTR     lpszDesktop,
  DWORD       dwFlags,
  BOOL        fInherit,
  ACCESS_MASK dwDesiredAccess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszDesktop | <span class="sal sal-in">[in]</span> | LPCWSTR | Name of the desktop to open (e.g. `L"Default"`, `L"Winlogon"`). Case-insensitive |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` or `DF_ALLOWOTHERACCOUNTHOOK` |
| fInherit | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass this handle on to a child process. Normally `FALSE` |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | What permissions you are requesting — `DESKTOP_*` access rights (table below) |

## Values

**[dwFlags, dwDesiredAccess (DESKTOP_*) Values →](/gwapi/en/api/opendesktopw/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **Return `HDESK`** — a desktop handle. Type: desktop handle. Close it with `CloseDesktop` when done — not `CloseHandle`.
- **Types cannot be mixed** — passing a window station handle where a desktop handle is expected fails with an error.
- Required rights: you only get the DESKTOP_* rights requested in `dwDesiredAccess`.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDESK` | The type name for a desktop handle |
| `ACCESS_MASK` | A 32-bit number holding a set of access rights |
| `BOOL` | A true/false value. `TRUE` = true, `FALSE` = false |
| **Desktop** | A separate desk where windows live. Only one is visible at a time |
| **Window station** | A room containing desktops. Every desktop lives in one window station |
| **Access rights** | The permissions requested when you obtain a handle |
| **NULL** | The value 0, meaning nothing / not supplied |

## Return value

An `HDESK` handle on success. `NULL` on failure — `ERROR_FILE_NOT_FOUND` (2) if the desktop does not exist, `ERROR_ACCESS_DENIED` (5) if access is refused.

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = OpenDesktopW(L"Default", 0, FALSE,
                           DESKTOP_ENUMERATE | DESKTOP_READOBJECTS);
if (!hDesk) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... EnumDesktopWindows(hDesk, ...) ... */
CloseDesktop(hDesk);
```
