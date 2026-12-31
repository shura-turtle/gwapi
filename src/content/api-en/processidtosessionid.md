---
name: ProcessIdToSessionId
dll: kernel32.dll
header: processthreadsapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Asks which session a process (given its PID number) is running in.
  A session is each user's login room — services are in session 0,
  and the desktop user normally starts from session 1.
why_use: >-
  Tools that list processes, and services, use it when they want to distinguish "which user's
  session is this program in".
related: [WTSGetActiveConsoleSessionId, GetCurrentProcessId, OpenProcess]
pitfalls:
  - "If the PID no longer exists (the process has closed), it returns FALSE. Check the return value before using the answer."
keywords: [session, pid, process, session number, process session]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ProcessIdToSessionId(
  DWORD  dwProcessId,
  DWORD *pSessionId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | PID number of the process to ask about |
| pSessionId | <span class="sal sal-out">[out]</span> | DWORD* | Address of the DWORD variable the answer session number will be written into (`&sid`) |

## Values

| Answer session number | Meaning |
|---|---|
| `0` | Session 0 — the room services run in. Since Vista, the user desktop is not in here |
| `1`, `2`, ... | User login sessions. Could be the console user or a Remote Desktop user |

To know whether it is the console session, compare the answer with
the answer from `WTSGetActiveConsoleSessionId()`.

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295) |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **PID** | Process ID, the number of each running program |
| **Session** | A "room" where one user is logged in. Each room has its own desktop |
| **Pointer (`*`)** | Not the variable itself, but the address where that variable is. The API writes the answer into that address |

## Return value

On success, `TRUE` and the session number in `*pSessionId`.
On failure, `FALSE` — look at the reason with `GetLastError()`
(the PID no longer existing is the most common reason).

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD sid = 0;
    if (!ProcessIdToSessionId(GetCurrentProcessId(), &sid)) {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
    printf("my session = %lu\n", sid);
    return 0;
}
```
