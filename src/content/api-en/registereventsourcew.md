---
name: RegisterEventSourceW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Gets a source handle under your program's name for writing events.
  ReportEventW uses this handle.
why_use: >-
  Before writing to the event log you register a source — so it shows which program wrote the event.
related: [ReportEventW, DeregisterEventSource, OpenEventLogW]
pitfalls:
  - "The source should be registered in the registry first — under HKLM\\SYSTEM\\CurrentControlSet\\Services\\EventLog\\Application\\<name> with EventMessageFile. Without it, message text will not show."
  - "Close it with DeregisterEventSource when done."
keywords: [event log, register source, event source]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE RegisterEventSourceW(
  LPCWSTR lpUNCServerName,
  LPCWSTR lpSourceName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUNCServerName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Name of the computer holding the log. `NULL` for your own |
| lpSourceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Your program/source name. E.g. `L"MyApp"` |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

Returns a source handle on success. `NULL` on failure — check `GetLastError()`.

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
if (hSrc) {
    ReportEventW(hSrc, EVENTLOG_INFORMATION_TYPE,
                 0, 1000, NULL, 0, 0, NULL, NULL);
    DeregisterEventSource(hSrc);
}
```
