---
name: GetProcessWindowStation
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets the handle of the window station the calling process is currently attached to.
  For a user program it's normally WinSta0; for a service
  it will be a separate non-interactive window station.
why_use: >-
  Used to remember the original before changing window stations (so you can reattach with
  SetProcessWindowStation), or to ask the current window station's name
  with GetUserObjectInformationW.
related: [SetProcessWindowStation, OpenWindowStationW, CreateWindowStationW, GetUserObjectInformationW]
pitfalls:
  - "Don't CloseWindowStation the returned handle — it's a handle Windows owns, not one you opened."
  - "If you want the name, you have to pass this handle to GetUserObjectInformationW (UOI_NAME) and ask — this API doesn't give the name."
keywords: [get process window station, current window station, HWINSTA, check WinSta0]
last_updated: "2026-12-30"
---

## Prototype

```c
HWINSTA GetProcessWindowStation(void);
```

## Parameters

No parameters — it just returns the calling process's window station.

## Values

**[WINSTA_* Values →](/gwapi/en/api/getprocesswindowstation/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **Return `HWINSTA`** — the process's window station handle. Type: window station handle. **Don't close it** — Windows owns it, there's no need to call `CloseWindowStation`.
- **Types can't be mixed** — this can't be used where a desktop is expected.
- Where it can be used: GetUserObjectInformationW, SetProcessWindowStation (to reattach the original), EnumDesktopsW, and so on.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HWINSTA` | The type name of a window station handle |
| **Window station** | A room bundling desktops + clipboard + global atoms. A process is attached to just one |
| **WinSta0** | The name of the logged-on user's interactive window station |
| **NULL** | The value 0, meaning nothing / not given. Returned on failure |

## Return value

On success, the window station's `HWINSTA` handle (don't close it). On failure, `NULL`.

## Example

```c
#include <windows.h>
#include <stdio.h>

HWINSTA hWinSta = GetProcessWindowStation();
if (!hWinSta) { printf("fail: %lu\n", GetLastError()); return 1; }

WCHAR name[256];
DWORD needed = 0;
if (GetUserObjectInformationW(hWinSta, UOI_NAME, name, sizeof(name), &needed))
    wprintf(L"window station: %s\n", name);   /* "WinSta0" for a user program */
/* don't CloseWindowStation(hWinSta) */
```
