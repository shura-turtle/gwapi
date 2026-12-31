---
name: WTSEnumerateSessionsW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the list of all sessions on the machine — session ID, WinStation
  name, and state. A session is like a separate room for one logon —
  services run in session 0 and users are in session 1, 2, and so on.
why_use: >-
  When a SYSTEM service wants to open a program on a user's desktop it
  first has to find which session actually has a user. This API gives that
  list; then WTSQueryUserToken gets the token.
related: [WTSQuerySessionInformationW, WTSQueryUserToken, WTSGetActiveConsoleSessionId, WTSSendMessageW]
pitfalls:
  - "Reserved must be 0 and Version must be 1. Other values fail."
  - "Free the returned array with WTSFreeMemory — do not use free() / HeapFree."
  - "NULL for hServer (WTS_CURRENT_SERVER_HANDLE) means this machine. For another machine pass a handle from WTSOpenServerW."
  - "Session 0 is the services' session — no user there. Look for a session that is WTSActive with an ID other than 0."
keywords: [session list, WTSEnumerateSessions, logon sessions, RDP sessions]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSEnumerateSessionsW(
  HANDLE             hServer,
  DWORD              Reserved,
  DWORD              Version,
  PWTS_SESSION_INFOW *ppSessionInfo,
  DWORD              *pCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle. `NULL` (`WTS_CURRENT_SERVER_HANDLE`) for this machine |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | Always pass `0` |
| Version | <span class="sal sal-in">[in]</span> | DWORD | Always pass `1` |
| ppSessionInfo | <span class="sal sal-out">[out]</span> | PWTS_SESSION_INFOW* | Where the address of the session array is written. Free it with `WTSFreeMemory` when done |
| pCount | <span class="sal sal-out">[out]</span> | DWORD* | Where the session count is written |

## Values

**[All State (WTS_CONNECTSTATE_CLASS) values and the WTS_SESSION_INFOW fields Values →](/gwapi/en/api/wtsenumeratesessionsw/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hServer`** — handle of a Remote Desktop server. For this machine just pass `NULL`; no real handle is needed. For another machine it comes from `WTSOpenServerW` and is closed with `WTSCloseServer`.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **Session** | A separate room for one logon. Services are in session 0, users start at session 1 |
| **WinStation** | The desktop/window-station name of a session — Console is the physical screen, RDP-Tcp#0 is a remote connection |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, with the array in `*ppSessionInfo` and the count in `*pCount`. On failure `FALSE` + `GetLastError()`. Do not forget to free the array with `WTSFreeMemory`.

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

PWTS_SESSION_INFOW info = NULL;
DWORD count = 0;
if (WTSEnumerateSessionsW(NULL, 0, 1, &info, &count)) {
    for (DWORD i = 0; i < count; i++)
        wprintf(L"session %lu  %s  state %d\n",
                info[i].SessionId, info[i].pWinStationName,
                info[i].State);
    WTSFreeMemory(info);
}
```

## Malicious usage

**Attacker view** — **Technique — System Owner/User Discovery (MITRE ATT&CK T1033) / session discovery.** Malware and lateral-movement tools use this API to see which users are logged on and whether RDP sessions exist, then pick a target for session hijacking or token theft.

**Defender view** — No dedicated event log. In EDR API telemetry, look at it together with later `WTSQueryUserToken` / token use.

Defense — Detect the chain from session enumeration to token use in your EDR.
