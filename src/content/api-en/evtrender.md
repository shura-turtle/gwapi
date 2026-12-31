---
name: EvtRender
dll: wevtapi.dll
header: winevt.h
category: event-log
status: documented
min_windows: Windows Vista+
summary: >-
  Converts an event handle into XML text (or an array of values).
  It makes an event from EvtNext readable.
why_use: >-
  Used to extract details (user, IP, process, etc.) from events found with EvtQuery, as XML.
related: [EvtQuery, ReadEventLogW, OpenEventLogW]
pitfalls:
  - "If you do not know the buffer size, call first with BufferSize=0 — it fails with ERROR_INSUFFICIENT_BUFFER (122) and BufferUsed gives the needed size; call again with that size (two-call pattern)."
  - "The XML is UTF-16 text — divide the byte count by 2 for the character count."
keywords: [event log, evtrender, xml, wevtapi, render event]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EvtRender(
  EVT_HANDLE Context,
  EVT_HANDLE Fragment,
  DWORD      Flags,
  DWORD      BufferSize,
  PVOID      Buffer,
  PDWORD     BufferUsed,
  PDWORD     PropertyCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Context | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | EVT_HANDLE | Render context (EvtCreateRenderContext). `NULL` for XML output |
| Fragment | <span class="sal sal-in">[in]</span> | EVT_HANDLE | Event handle from EvtNext |
| Flags | <span class="sal sal-in">[in]</span> | DWORD | Output form — see values below |
| BufferSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size in bytes |
| Buffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PVOID | Buffer that receives the XML/values |
| BufferUsed | <span class="sal sal-out">[out]</span> | PDWORD | Bytes actually used / needed |
| PropertyCount | <span class="sal sal-out">[out]</span> | PDWORD | Number of properties for value-array output |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Flags တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `EvtRenderEventValues` | `0` | Render as an array of values (needs a Context) |
| `EvtRenderEventXml` | `1` | Render as XML text (most common) |
| `EvtRenderBookmark` | `2` | Render as bookmark XML |

## Terms

| Term | Explanation |
|---|---|
| `EVT_HANDLE` | Handle from Windows Event Log (wevtapi). Close it with EvtClose, not CloseHandle |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `PVOID` | Pointer that can point to any data type |
| `PDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success. If the buffer is too small, `FALSE` + `ERROR_INSUFFICIENT_BUFFER` (122), with the needed size in `BufferUsed`.

## Example

```c
DWORD used = 0, props = 0;
EvtRender(NULL, hEvent, EvtRenderEventXml, 0, NULL, &used, &props);
WCHAR* xml = (WCHAR*)malloc(used);
if (EvtRender(NULL, hEvent, EvtRenderEventXml,
              used, xml, &used, &props))
    wprintf(L"%s\n", xml);
free(xml);
```
