---
name: SetUserObjectInformationW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Sets information for a desktop or window station.
  GetUserObjectInformationW asks; this writes — but what can be written
  is limited, mainly UOI_FLAGS (whether it is inherited).
why_use: >-
  Used when you want to change whether a desktop/window station handle is passed on
  (inherited) to a child process. For example, if you create a separate desktop
  and want a child process to start on that desktop, the handle must be made
  inheritable.
related: [GetUserObjectInformationW, CreateDesktopW, CreateWindowStationW, GetThreadDesktop]
pitfalls:
  - "The only writable nIndex values are UOI_FLAGS (1) and UOI_TIMERPROC_EXCEPTION_SUPPRESSION (7). UOI_NAME / UOI_TYPE / UOI_USER_SID and the like cannot be written — those are only available on the Get side."
  - "UOI_TIMERPROC_EXCEPTION_SUPPRESSION is not for a desktop/window station — hObj must be given the GetCurrentProcess() pseudo handle, and pvInfo must point to a BOOL."
  - "Do not touch USEROBJECTFLAGS.fReserved — leave it 0. WSF_VISIBLE in dwFlags only means something for a window station."
  - "Read the current flags first with GetUserObjectInformationW (UOI_FLAGS) and change only what is needed — replacing everything with 0 can cause unwanted changes."
keywords: [set user object information, UOI_FLAGS, inherit handle, USEROBJECTFLAGS, WSF_VISIBLE, desktop inherit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetUserObjectInformationW(
  HANDLE hObj,
  int    nIndex,
  PVOID  pvInfo,
  DWORD  nLength
);

typedef struct _USEROBJECTFLAGS {
  BOOL  fInherit;   /* whether the handle is passed to a child process */
  BOOL  fReserved;  /* reserved — leave 0 */
  DWORD dwFlags;    /* WSF_VISIBLE etc. */
} USEROBJECTFLAGS;
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObj | <span class="sal sal-in">[in]</span> | HANDLE | Desktop (`HDESK`) / window station (`HWINSTA`) handle. For `UOI_TIMERPROC_EXCEPTION_SUPPRESSION`, the `GetCurrentProcess()` pseudo handle |
| nIndex | <span class="sal sal-in">[in]</span> | int | What to set — only `UOI_FLAGS` (1) or `UOI_TIMERPROC_EXCEPTION_SUPPRESSION` (7) work |
| pvInfo | <span class="sal sal-in">[in]</span> | PVOID | Buffer holding the value to set. A `USEROBJECTFLAGS` struct for UOI_FLAGS, a `BOOL` for TIMERPROC |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | Buffer size (bytes) — e.g. `sizeof(USEROBJECTFLAGS)` |

## Values

**[nIndex (UOI_*), USEROBJECTFLAGS.dwFlags, USEROBJECTFLAGS fields Values →](/gwapi/en/api/setuserobjectinformationw/values/)**

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hObj`** — desktop or window station handle. Type: `HDESK` / `HWINSTA` (process pseudo handle for the TIMERPROC flag). Where it comes from: CreateDesktopW / OpenDesktopW / CreateWindowStationW / OpenWindowStationW.
- **Types cannot be mixed** — passing a file/token handle here fails with an error.
- **How to close depends on where it came from** — one from Create/Open is closed with CloseDesktop/CloseWindowStation; one from Get* must not be closed.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number that says "I will use this" |
| `PVOID` | An address that can point to any type (pointer) |
| `BOOL` | True/false value. `TRUE` = success/true, `FALSE` = failure/false |
| **Inherit** | Passing a handle on when a child process starts. Only if passed on can the child use that desktop/window station |
| **Desktop** | The desk surface where windows live |
| **Window station** | A room containing desktops |
| **Struct** | A form collecting related pieces of information together |
| **NULL** | The value 0, meaning nothing/not provided |

## Return value

On success `TRUE`. On failure `FALSE` — it fails if nIndex is wrong (passing a non-writable UOI_*) or the handle type is wrong.

## Example

```c
#include <windows.h>
#include <stdio.h>

HDESK hDesk = CreateDesktopW(L"ChildDesktop", NULL, NULL, 0,
                             GENERIC_ALL, NULL);
if (!hDesk) { printf("create fail: %lu\n", GetLastError()); return 1; }

/* make this desktop handle inheritable by a child process */
USEROBJECTFLAGS flags = {0};
DWORD needed = 0;
GetUserObjectInformationW(hDesk, UOI_FLAGS, &flags, sizeof(flags), &needed);
flags.fInherit = TRUE;
if (!SetUserObjectInformationW(hDesk, UOI_FLAGS, &flags, sizeof(flags)))
    printf("set fail: %lu\n", GetLastError());

/* ... CreateProcessW(..., bInheritHandles=TRUE, ...) ... */
CloseDesktop(hDesk);
```
