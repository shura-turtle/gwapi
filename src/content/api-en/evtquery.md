---
name: EvtQuery
dll: wevtapi.dll
header: winevt.h
category: event-log
status: documented
min_windows: Windows Vista+
summary: >-
  Queries events in an event log channel (or .evtx file) with an
  XPath query. This is the modern API — more powerful than legacy ReadEventLogW.
why_use: >-
  Used to read events filtered by Event ID, time, and more. Iterate the returned handle with EvtNext and turn each event into text with EvtRender.
related: [EvtRender, ReadEventLogW, OpenEventLogW]
pitfalls:
  - "Close returned handles with EvtClose — not CloseHandle."
  - "Reading the Security channel usually needs admin — otherwise ERROR_ACCESS_DENIED (5)."
  - "A malformed query fails with ERROR_EVT_INVALID_QUERY — check the XPath syntax."
keywords: [event log, evtquery, xpath, wevtapi, query events]
last_updated: "2026-12-31"
---

## Prototype

```c
EVT_HANDLE EvtQuery(
  EVT_HANDLE Session,
  LPCWSTR    Path,
  LPCWSTR    Query,
  DWORD      Flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Session | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | EVT_HANDLE | Remote computer session (EvtOpenSession). `NULL` for your own computer |
| Path | <span class="sal sal-in">[in]</span> | LPCWSTR | Channel name (`L"Security"`) or .evtx file path |
| Query | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | XPath query. `L"*"` for everything, or filter like `L"*[System[(EventID=4625)]]"` |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | Query flags — see values below |

## Values

**[Flags values →](/gwapi/en/api/evtquery/values/)**

## Terms

| Term | Explanation |
|---|---|
| `EVT_HANDLE` | Handle from Windows Event Log (wevtapi). Close it with EvtClose, not CloseHandle |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

On success returns an `EVT_HANDLE` to the query results (iterate with EvtNext). `NULL` on failure — check `GetLastError()`.

## Example

```c
EVT_HANDLE hQuery = EvtQuery(NULL, L"Security",
    L"*[System[(EventID=4625)]]",  /* failed logons */
    EvtQueryChannelPath | EvtQueryReverseDirection);
if (!hQuery) { printf("fail: %lu\n", GetLastError()); return 1; }
EVT_HANDLE hEvent;
DWORD returned;
while (EvtNext(hQuery, 1, &hEvent, INFINITE, 0, &returned)) {
    /* ... EvtRender(hEvent, ...) ... */
    EvtClose(hEvent);
}
EvtClose(hQuery);
```

## Malicious usage

**Attacker view** — An attacker can query the Security log to read logon records, process creation, and more — checking their own traces or gathering target information. But EvtQuery is also a normal API for admin/SIEM tools.

**Defender view** — An unusual process heavily querying the Security channel, followed by log clearing (1102).

Defense — restrict Security log read access, forward logs off-box, and alert on 1102/104.
