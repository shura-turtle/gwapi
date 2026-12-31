---
name: ClearEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Clears every record in an event log.
  It can optionally save a backup file before clearing.
why_use: >-
  Used by admins to clear a full log or clean up after testing.
related: [OpenEventLogW, BackupEventLogW, GetNumberOfEventLogRecords]
pitfalls:
  - "Cleared records cannot be recovered — without a backup they are gone for good."
  - "Clearing the Security log needs admin + SeSecurityPrivilege. Clearing itself creates event 1102 (Security) / 104 (System) — a trace remains."
keywords: [event log, clear log, "1102", "104"]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ClearEventLogW(
  HANDLE  hEventLog,
  LPCWSTR lpBackupFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Log handle from OpenEventLogW |
| lpBackupFileName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | File path to back up to before clearing. `NULL` for no backup |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Application");
if (hLog) {
    ClearEventLogW(hLog, L"C:\\backup-app.evt"); /* backup first */
    CloseEventLog(hLog);
}
```

## Malicious usage

**Attacker view** — Clearing logs is a key attacker anti-forensics step (Clear Windows Event Logs, MITRE ATT&CK T1070.001) — wiping Security/System/Application logs so nobody can see what they did. But the act of clearing itself is recorded as event 1102 (Security log cleared) and 104 (System log cleared).

**Defender view** — Event IDs 1102 and 104, especially at unusual times or by unusual users. The wevtutil cl / Clear-EventLog commands use this same API underneath.

Defense — forward logs in real time to another server/SIEM (a copy survives clearing), alert on 1102/104, and give log-clearing rights to as few admins as possible.
