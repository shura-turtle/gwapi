---
name: BackupEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Saves a whole event log as a backup file (.evt).
  It does not clear the log — it only copies it.
why_use: >-
  Used to preserve records before clearing a log or moving machines.
related: [ClearEventLogW, OpenEventLogW, ReadEventLogW]
pitfalls:
  - "Fails if the backup file already exists — give a new name."
  - ".evt is the legacy format — the new one is .evtx (EvtExportLog). Open .evt in the legacy Event Viewer style."
keywords: [event log, backup log, evt]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL BackupEventLogW(
  HANDLE  hEventLog,
  LPCWSTR lpBackupFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Log handle from OpenEventLogW |
| lpBackupFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | File path for the backup (must not already exist) |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"Security");
if (hLog) {
    BackupEventLogW(hLog, L"C:\\security-backup.evt");
    CloseEventLog(hLog);
}
```
