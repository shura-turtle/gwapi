---
name: GetNumberOfEventLogRecords
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Counts how many records are in an event log.
why_use: >-
  Used to check log size or watch whether new records have arrived.
related: [OpenEventLogW, ReadEventLogW, ClearEventLogW]
pitfalls:
  - "The count is only as of the moment of the call — the log keeps growing."
keywords: [event log, count records, number of records]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetNumberOfEventLogRecords(
  HANDLE  hEventLog,
  PDWORD  NumberOfRecords
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Log handle from OpenEventLogW |
| NumberOfRecords | <span class="sal sal-out">[out]</span> | PDWORD | Address of a DWORD that receives the record count |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `PDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hLog = OpenEventLogW(NULL, L"System");
DWORD count = 0;
if (hLog && GetNumberOfEventLogRecords(hLog, &count))
    printf("System log records: %lu\n", count);
if (hLog) CloseEventLog(hLog);
```
