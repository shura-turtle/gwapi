---
name: GetUserObjectInformationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Asks for information about a desktop or window station —
  name, type, the owning user's SID, flags, and so on.
  What you're asking is chosen with a UOI_* number.
why_use: >-
  Used when you want to know the current desktop/window station name (Default or WinSta0),
  to check whether a desktop is receiving input, or to know which user owns the object.
related: [SetUserObjectInformationW, GetThreadDesktop, GetProcessWindowStation, OpenDesktopW]
pitfalls:
  - "If the buffer isn't big enough it returns FALSE and puts the size needed (bytes) in lpnLengthNeeded. For things of uncertain size like UOI_USER_SID, use the pattern of asking once first and calling again once you know the size."
  - "UOI_HEAPSIZE and UOI_IO are only available from Windows Vista onward, and UOI_HEAPSIZE/UOI_IO only work with a desktop handle — give a window station and it fails."
  - "With UOI_USER_SID, if no user is attached, lpnLengthNeeded comes back 0 — that means there is no SID, it's not an error."
  - "hObj must be a desktop or window station handle — give another handle type and it fails."
keywords: [get user object information, UOI_NAME, desktop name, window station name, UOI_FLAGS, USEROBJECTFLAGS]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserObjectInformationW(
  HANDLE  hObj,
  int     nIndex,
  PVOID   pvInfo,
  DWORD   nLength,
  LPDWORD lpnLengthNeeded
);

typedef struct _USEROBJECTFLAGS {
  BOOL  fInherit;   /* pass the handle on to child processes? */
  BOOL  fReserved;  /* reserved — don't use */
  DWORD dwFlags;    /* WSF_VISIBLE, etc. */
} USEROBJECTFLAGS;
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObj | <span class="sal sal-in">[in]</span> | HANDLE | A desktop (`HDESK`) or window station (`HWINSTA`) handle |
| nIndex | <span class="sal sal-in">[in]</span> | int | What you're asking — a `UOI_*` value (table below) |
| pvInfo | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PVOID | Buffer the answer is written into. The type depends on nIndex |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (bytes) |
| lpnLengthNeeded | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Where the size needed/written (bytes) is written back. Can be `NULL` if not needed |

## Values

**[nIndex (UOI_*), USEROBJECTFLAGS.dwFlags Values →](/gwapi/en/api/getuserobjectinformationw/values/)**

## Terms

### Handle details

A handle is a handle given by Windows — it is not the thing itself. On this page —

- **`hObj`** — a desktop or window station handle. Type: only `HDESK` or `HWINSTA` will do. Where you get it: GetThreadDesktop / GetProcessWindowStation / OpenDesktopW / OpenWindowStationW / CreateDesktopW / CreateWindowStationW.
- **Types can't be mixed** — giving a file/process/token handle here fails with an error.
- **How you close it depends on where you got it** — don't close one from Get*; close one from Open/Create with CloseDesktop/CloseWindowStation.
- See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one" |
| `PVOID` | An address (pointer) that can point to any type. Used where a buffer is given |
| `BOOL` | A true/false value. `TRUE` = success, `FALSE` = failure |
| **SID** | The permanent number identity of each user/group (for example S-1-5-21-...) |
| **Desktop** | The desk where windows are placed |
| **Window station** | The room desktops are grouped in |
| **Buffer** | A place in memory that holds data temporarily. If it isn't big enough, the API tells you the size needed |
| **NULL** | The value 0, meaning nothing / not given |

## Return value

On success, `TRUE`, with the answer in the `pvInfo` buffer. On failure, `FALSE` — if the buffer isn't big enough, `ERROR_INSUFFICIENT_BUFFER` (122) with the size needed in `lpnLengthNeeded`.

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = GetThreadDesktop(GetCurrentThreadId());  /* don't close */
WCHAR name[256], type[256];
DWORD needed = 0;
GetUserObjectInformationW(hDesk, UOI_NAME, name, sizeof(name), &needed);
GetUserObjectInformationW(hDesk, UOI_TYPE, type, sizeof(type), &needed);
wprintf(L"%s (%s)\n", name, type);   /* for example Default (Desktop) */

BOOL hasInput = FALSE;
if (GetUserObjectInformationW(hDesk, UOI_IO, &hasInput,
                              sizeof(hasInput), &needed))
    printf("receiving input: %s\n", hasInput ? "yes" : "no");
```
