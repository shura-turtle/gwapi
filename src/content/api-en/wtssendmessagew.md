---
name: WTSSendMessageW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Shows a message box on a session's desktop. When a service in session 0
  wants to show a notice inside a user session this is the way —
  MessageBoxW only appears in your own session.
why_use: >-
  Update/installer services use it to show a notice such as “about to
  restart” to the logged-on user and wait for the answer (OK/Cancel).
related: [WTSEnumerateSessionsW, WTSGetActiveConsoleSessionId, MessageBoxW, WTSQuerySessionInformationW]
pitfalls:
  - "TitleLength and MessageLength are byte counts, not character counts. For Unicode that is wcslen * sizeof(WCHAR)."
  - "With bWait TRUE it waits until the user clicks (or Timeout runs out). With FALSE it returns at once and pResponse holds IDASYNC."
  - "Timeout is in seconds. 0 means wait without limit (only when bWait is TRUE)."
  - "If the session has no user (like session 0) nobody sees the message — find the session first."
keywords: [session message, notify user, service message box]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSSendMessageW(
  HANDLE hServer,
  DWORD  SessionId,
  LPWSTR pTitle,
  DWORD  TitleLength,
  LPWSTR pMessage,
  DWORD  MessageLength,
  DWORD  Style,
  DWORD  Timeout,
  DWORD  *pResponse,
  BOOL   bWait
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle. `NULL` for this machine |
| SessionId | <span class="sal sal-in">[in]</span> | DWORD | Session number to show the message in |
| pTitle | <span class="sal sal-in">[in]</span> | LPWSTR | Message box title text |
| TitleLength | <span class="sal sal-in">[in]</span> | DWORD | Title length (bytes) |
| pMessage | <span class="sal sal-in">[in]</span> | LPWSTR | Message text |
| MessageLength | <span class="sal sal-in">[in]</span> | DWORD | Message length (bytes) |
| Style | <span class="sal sal-in">[in]</span> | DWORD | `MB_*` flags choosing buttons and icon — see Values |
| Timeout | <span class="sal sal-in">[in]</span> | DWORD | Seconds to wait. 0 = no limit |
| pResponse | <span class="sal sal-out">[out]</span> | DWORD* | Where the button the user clicked is written (`IDOK` and so on) |
| bWait | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = wait for the answer, `FALSE` = show it and return at once |

## Values

**[Style (MB_*) flags and pResponse answers Values →](/gwapi/en/api/wtssendmessagew/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hServer`** — handle of a Remote Desktop server. For this machine just pass `NULL`. For another machine it comes from `WTSOpenServerW` and is closed with `WTSCloseServer`.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **Session** | A separate room for one logon. Services are in session 0, users start at session 1 |
| `LPWSTR` | Address of Unicode text |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, with the clicked button (or `IDTIMEOUT`/`IDASYNC`) in `*pResponse`. On failure `FALSE` + `GetLastError()`.

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#pragma comment(lib, "wtsapi32.lib")

DWORD session = WTSGetActiveConsoleSessionId();
WCHAR title[] = L"Update";
WCHAR msg[] = L"Restart in 5 minutes. OK?";
DWORD response = 0;
WTSSendMessageW(NULL, session, title,
    (DWORD)(wcslen(title) * sizeof(WCHAR)),
    msg, (DWORD)(wcslen(msg) * sizeof(WCHAR)),
    MB_OKCANCEL | MB_ICONWARNING, 60, &response, TRUE);
```

## Malicious usage

**Attacker view** — Scareware and fake-warning malware uses this to show messages inside the user session such as “your PC is infected, call this number”. Coming from service level it can look more trustworthy.

**Defender view** — No dedicated event log. Investigate an unknown service/process showing session messages.

Defense — Warn users: Windows does not show message boxes telling them to phone a number.
