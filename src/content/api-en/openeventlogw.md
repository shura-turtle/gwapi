---
name: OpenEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Opens a handle to read an event log (Application/System/Security
  and so on). This is the legacy API — the new one is EvtQuery (wevtapi).
why_use: >-
  You need this handle first to read log records (ReadEventLogW), count them, or clear the log (ClearEventLogW).
related: [ReadEventLogW, ClearEventLogW, BackupEventLogW, EvtQuery]
pitfalls:
  - "Close it with CloseEventLog when done — not CloseHandle."
  - "Opening the Security log needs admin + SeSecurityPrivilege — otherwise ERROR_ACCESS_DENIED (5)."
  - "The log name is the short form — \"Application\", \"System\", \"Security\" — not a full channel name."
keywords: [event log, open log, Application, System, Security]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE OpenEventLogW(
  LPCWSTR lpUNCServerName,
  LPCWSTR lpSourceName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUNCServerName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Name of the computer holding the log. `NULL` for your own computer |
| lpSourceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Log name — `L"Application"`, `L"System"`, `L"Security"`, etc. |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

Returns a log handle on success. `NULL` on failure — check `GetLastError()`.

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Application");
if (!hLog) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... ReadEventLogW(hLog, ...) ... */
CloseEventLog(hLog);
```

## Malicious usage

**Attacker view** — An attacker may read logs to check how much trace they left (recon) — for example logon records in the Security log. Reading logs is also normal admin work, so this alone proves nothing.

**Defender view** — An unusual process/user opening the Security log, followed by a log-clear event (1102/104).

Defense — restrict Security log read access to admins and forward logs to another server.
