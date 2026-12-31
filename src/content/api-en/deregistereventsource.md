---
name: DeregisterEventSource
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Closes a source handle obtained from RegisterEventSourceW.
why_use: >-
  To close the handle after writing events — not closing it leaks the handle.
related: [RegisterEventSourceW, ReportEventW, OpenEventLogW]
pitfalls:
  - "Not for OpenEventLogW handles — those use CloseEventLog. Do not mix them up."
keywords: [event log, close source, deregister]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL DeregisterEventSource(
  HANDLE hEventLog
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Handle from RegisterEventSourceW |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
/* ... ReportEventW(hSrc, ...) ... */
DeregisterEventSource(hSrc);
```
