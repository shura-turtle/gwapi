---
name: GetThreadDesktop
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets the handle of which desktop a thread is currently on.
  Normally, for your own thread, you call GetThreadDesktop(GetCurrentThreadId()).
why_use: >-
  Used to remember the original desktop before switching desktops (so you can go back),
  or to ask the current desktop's name with GetUserObjectInformationW.
related: [SetThreadDesktop, CreateDesktopW, OpenDesktopW, GetUserObjectInformationW]
pitfalls:
  - "Don't CloseDesktop the returned handle — it's a handle Windows owns, not one you opened."
  - "This handle can be used in places like GetUserObjectInformationW / SetThreadDesktop, but the access rights it carries are whatever Windows set — you can't ask for more."
keywords: [get thread desktop, current desktop, HDESK, current desktop, remember desktop]
last_updated: "2026-12-30"
---

## Prototype

```c
HDESK GetThreadDesktop(
  DWORD dwThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwThreadId | <span class="sal sal-in">[in]</span> | DWORD | The number (TID) of the thread whose desktop you're asking about. For your own thread, `GetCurrentThreadId()` |

## Values

**[DESKTOP_* Values →](/gwapi/en/api/getthreaddesktop/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **Return `HDESK`** — the thread's desktop handle. Type: desktop handle. **Don't close it** — Windows owns it, there's no need to call `CloseDesktop`.
- **Types can't be mixed** — this can't be used where a window station is expected.
- Where it can be used: GetUserObjectInformationW, SetThreadDesktop, GetUserObjectSecurity, and so on.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HDESK` | The type name of a desktop handle |
| `DWORD` | A 32-bit unsigned integer. Used for the thread number (TID) |
| **Thread** | One working path inside a process. The desktop is separate for each thread |
| **Desktop** | A separate desk where windows are placed. Its usual name is "Default" |
| **NULL** | The value 0, meaning nothing / not given. Returned on failure |

## Return value

On success, the desktop's `HDESK` handle (don't close it). On failure, `NULL` — it tends to fail if the thread number is wrong.

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = GetThreadDesktop(GetCurrentThreadId());
if (!hDesk) { printf("fail: %lu\n", GetLastError()); return 1; }

WCHAR name[256];
DWORD needed = 0;
if (GetUserObjectInformationW(hDesk, UOI_NAME, name, sizeof(name), &needed))
    wprintf(L"current desktop: %s\n", name);   /* normally "Default" */
/* don't CloseDesktop(hDesk) */
```
