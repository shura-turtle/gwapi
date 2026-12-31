---
name: ReportEventW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Writes one of your program's events into the event log.
  Used with the handle from RegisterEventSourceW.
why_use: >-
  Used by a service/app to record errors, warnings, and status so they show in Event Viewer.
related: [RegisterEventSourceW, DeregisterEventSource, OpenEventLogW]
pitfalls:
  - "Without a message file (EventMessageFile in the registry), Event Viewer shows \"description cannot be found\" — the real text comes from the message DLL; lpStrings only fill placeholders."
  - "The high bits of dwEventID hold severity/facility — your own ID is the low 16 bits."
keywords: [event log, write event, report event, Event Viewer]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReportEventW(
  HANDLE   hEventLog,
  WORD     wType,
  WORD     wCategory,
  DWORD    dwEventID,
  PSID     lpUserSid,
  WORD     wNumStrings,
  DWORD    dwDataSize,
  LPCWSTR* lpStrings,
  LPVOID   lpRawData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Handle from RegisterEventSourceW |
| wType | <span class="sal sal-in">[in]</span> | WORD | Event type — see values below |
| wCategory | <span class="sal sal-in">[in]</span> | WORD | Category number (from the message file). 0 if none |
| dwEventID | <span class="sal sal-in">[in]</span> | DWORD | Event ID number |
| lpUserSid | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PSID | Which user it relates to. `NULL` if not needed |
| wNumStrings | <span class="sal sal-in">[in]</span> | WORD | Number of strings in lpStrings |
| dwDataSize | <span class="sal sal-in">[in]</span> | DWORD | Size of lpRawData in bytes. 0 if none |
| lpStrings | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Array of insertion string pointers (for %1, %2 placeholders) |
| lpRawData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Raw binary data. `NULL` if none |

## Values

**[wType values →](/gwapi/en/api/reporteventw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `WORD` | 16-bit unsigned integer (0 to 65,535) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `PSID` | Address of a Security Identifier (the ID distinguishing a user/group). Pass NULL if not needed |
| `LPVOID` | Pointer that can point to any data type. The API itself knows the type |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hSrc = RegisterEventSourceW(NULL, L"MyApp");
const WCHAR* strings[] = { L"backup finished" };
ReportEventW(hSrc, EVENTLOG_INFORMATION_TYPE, 0, 1000,
             NULL, 1, 0, strings, NULL);
DeregisterEventSource(hSrc);
```

## Malicious usage

**Attacker view** — An attacker can flood the log with fake events (log flooding) or hide their actions behind events that look normal. Writing events is itself normal app behavior.

**Defender view** — A sudden flood of events from an unknown source, and the log filling up so old records are lost.

Defense — size log retention generously, forward logs to another server, and alert on new sources.
