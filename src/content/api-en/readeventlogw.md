---
name: ReadEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  Reads records from an opened event log into a buffer.
  Each record follows the previous as an EVENTLOGRECORD struct.
why_use: >-
  Used to inspect/search log events from a program. For new code, EvtQuery + EvtRender is easier.
related: [OpenEventLogW, EvtQuery, EvtRender, GetNumberOfEventLogRecords]
pitfalls:
  - "If the buffer is too small it fails with ERROR_INSUFFICIENT_BUFFER (122) and pnMinNumberOfBytesNeeded gives the needed size — call again with that size."
  - "Records vary in size (depending on their strings) — use the Length field to jump to the next record."
  - "ERROR_HANDLE_EOF (38) at the end is not a real error — it means no more records."
keywords: [event log, read log, EVENTLOGRECORD]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReadEventLogW(
  HANDLE  hEventLog,
  DWORD   dwReadFlags,
  DWORD   dwRecordOffset,
  LPVOID  lpBuffer,
  DWORD   nNumberOfBytesToRead,
  DWORD*  pnBytesRead,
  DWORD*  pnMinNumberOfBytesNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | Log handle from OpenEventLogW |
| dwReadFlags | <span class="sal sal-in">[in]</span> | DWORD | Read flags (combine with `|`) — see values below |
| dwRecordOffset | <span class="sal sal-in">[in]</span> | DWORD | Record number to start at for SEEK_READ. 0 for SEQUENTIAL |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the records |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer size in bytes |
| pnBytesRead | <span class="sal sal-out">[out]</span> | PDWORD | How many bytes were actually read |
| pnMinNumberOfBytesNeeded | <span class="sal sal-out">[out]</span> | PDWORD | If the buffer is too small, receives the minimum size needed |

## Values

**[dwReadFlags values →](/gwapi/en/api/readeventlogw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `LPVOID` | Pointer that can point to any data type. The API itself knows the type |
| `PDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success. `FALSE` on failure — `ERROR_HANDLE_EOF` (38) means the end, `ERROR_INSUFFICIENT_BUFFER` (122) means the buffer is too small.

## Example

```c
BYTE buf[65536];
DWORD read, need;
BOOL ok = ReadEventLogW(hLog,
    EVENTLOG_BACKWARDS_READ | EVENTLOG_SEQUENTIAL_READ,
    0, buf, sizeof(buf), &read, &need);
if (ok) {
    EVENTLOGRECORD* rec = (EVENTLOGRECORD*)buf;
    printf("newest EventID: %lu\n", rec->EventID & 0xFFFF);
}
```
