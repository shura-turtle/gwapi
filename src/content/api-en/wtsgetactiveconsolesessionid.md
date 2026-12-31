---
name: WTSGetActiveConsoleSessionId
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gets the number of the session currently logged in at the machine's
  physical console (the screen with the keyboard/monitor directly attached).
  A session is each user's login room — logging in over Remote Desktop gets a separate session.
why_use: >-
  Used when a service (a background program running in session 0) wants to know
  "which session is the user sitting in front of the machine right now".
  For example, if a service wants to open a program on the user's desktop,
  it first has to get this session number.
related: [ProcessIdToSessionId, WTSQueryUserToken, GetCurrentProcessId]
pitfalls:
  - "If no session is attached to the console it returns 0xFFFFFFFF. Do not take that as a real session number — check first."
  - "A Remote Desktop session is not the console session. This API does not show a user logged in over RDP."
keywords: [session, console, wts, remote desktop, session number, login session]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WTSGetActiveConsoleSessionId(void);
```

No parameters. Call it and the answer comes straight back.

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (none) | — | — | Nothing to pass |

## Values

| Returned value | Hex value | Meaning |
|---|---|---|
| Normal session number | `0x00000001`, `0x00000002`, etc. | Number of the session logged in at the console. A normal desktop user starts from 1 |
| `0` | `0x00000000` | Session 0 — the session services run in. From Vista onward the user desktop is no longer session 0 |
| No session | `0xFFFFFFFF` | No session is attached to the console (for example nobody has logged in yet at the login screen) |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295) |
| **Session** | One "room" a user is logged into. Each room has its own desktop and its own programs |
| **Console** | The machine's own keyboard/monitor. Not the same as Remote Desktop coming in over the network |
| **Service** | A program running in the background from before any user logs in. It lives in session 0 |
| `0xFFFFFFFF` | The largest DWORD value (also seen as -1). A special value showing "none / failure" |

## Return value

The console session number. If no session is attached to the console, `0xFFFFFFFF`.
No need to check with `GetLastError` — just check this value.

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD sid = WTSGetActiveConsoleSessionId();
    if (sid == 0xFFFFFFFF) {
        printf("no console session\n");
        return 1;
    }
    printf("console session = %lu\n", sid);
    return 0;
}
```
