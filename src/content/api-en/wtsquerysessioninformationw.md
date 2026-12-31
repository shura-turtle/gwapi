---
name: WTSQuerySessionInformationW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Asks for one piece of information about a session — user name, domain,
  client name, state, and so on. You choose what you want with
  WTSInfoClass.
why_use: >-
  If you only know a session ID and want to know which user is in it, ask
  with WTSUserName. Services commonly use this to check who is logged on.
related: [WTSEnumerateSessionsW, WTSQueryUserToken, WTSGetActiveConsoleSessionId]
pitfalls:
  - "Free the returned buffer with WTSFreeMemory."
  - "The answer type depends on the class — some are text, some DWORD, some a structure. The wrong class means reading the answer wrongly."
  - "WTS_CURRENT_SESSION (-1) for SessionId means your own session. NULL for hServer means this machine."
  - "On a session with no user (for example session 0), WTSUserName returns empty text — that is not an error."
keywords: [session user name, WTSUserName, WTS_INFO_CLASS, who is logged on]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSQuerySessionInformationW(
  HANDLE         hServer,
  DWORD          SessionId,
  WTS_INFO_CLASS WTSInfoClass,
  LPWSTR         *ppBuffer,
  DWORD          *pBytesReturned
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle. `NULL` for this machine |
| SessionId | <span class="sal sal-in">[in]</span> | DWORD | Session number to ask about. `WTS_CURRENT_SESSION` (-1) for your own |
| WTSInfoClass | <span class="sal sal-in">[in]</span> | WTS_INFO_CLASS | Value choosing what information you want — all of them are in Values below |
| ppBuffer | <span class="sal sal-out">[out]</span> | LPWSTR* | Where the answer buffer's address is written. Free with `WTSFreeMemory` |
| pBytesReturned | <span class="sal sal-out">[out]</span> | DWORD* | Where the answer size (bytes) is written |

## Values

**[All WTSInfoClass (WTS_INFO_CLASS) values Values →](/gwapi/en/api/wtsquerysessioninformationw/values/)**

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
| `LPWSTR*` | Address where the address of a Unicode text buffer is written — an address of an address |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, with the answer in `*ppBuffer` and its byte size in `*pBytesReturned`. On failure `FALSE` + `GetLastError()`. Free the buffer with `WTSFreeMemory`.

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

LPWSTR user = NULL;
DWORD bytes = 0;
if (WTSQuerySessionInformationW(NULL, WTS_CURRENT_SESSION,
        WTSUserName, &user, &bytes)) {
    wprintf(L"user: %s\n", user);
    WTSFreeMemory(user);
}
```

## Malicious usage

**Attacker view** — **Technique — System Owner/User Discovery (T1033).** Seen in the discovery step that collects each session's user/domain/client details to learn who is logged on and which machine is connected over RDP.

**Defender view** — No dedicated event log. Watch it together with session enumeration in EDR telemetry.

Defense — Monitor the discovery chain in your EDR and restrict unnecessary remote session access.
