---
name: PeekNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Peeks at data in a pipe without taking it out — first checking how much has arrived and what it contains.
why_use: >-
  Used when you want to check whether data exists without waiting, or build a buffer only after knowing the message size. Unlike ReadFile, it does not remove the data.
related: [CreateNamedPipeW, GetNamedPipeInfo, ReadFile, ConnectNamedPipe]
pitfalls:
  - "After peeking, the data is still in the pipe — it only comes out when you read it again with ReadFile."
  - "If the buffer is small you get ERROR_MORE_DATA (234), but lpBytesLeftThisMessage contains the remaining amount."
  - "It also works on anonymous pipes, not just named pipes."
  - "If the client has not connected yet / has disconnected, ERROR_BROKEN_PIPE (109) can occur."
keywords: [peek, peek pipe, pipe data available]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PeekNamedPipe(
  HANDLE  hNamedPipe,
  LPVOID  lpBuffer,
  DWORD   nBufferSize,
  LPDWORD lpBytesRead,
  LPDWORD lpTotalBytesAvail,
  LPDWORD lpBytesLeftThisMessage
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | Pipe handle |
| lpBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Where to put the peeked data (NULL if not needed) |
| nBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size |
| lpBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Bytes actually copied |
| lpTotalBytesAvail | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Total bytes present in the pipe |
| lpBytesLeftThisMessage | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Bytes remaining in this message (message mode) |

## Values

**[Pipe flag Values →](/gwapi/en/api/peeknamedpipe/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Pipe** | A channel data flows through between two programs. WriteFile at one end, ReadFile at the other |
| `HANDLE` | A handle given by Windows. It is not the object itself — it is a number saying "I will use this". A different type cannot be mixed in even if the number matches. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address that can point to any type (buffer) |
| `LPDWORD` | The address of a DWORD variable — so the result can be written there |

## Return value

`TRUE` on success. On failure `FALSE` + `GetLastError()` (234 = more remains, 109 = the other end has closed).

## Example

```c
DWORD avail = 0;
if (PeekNamedPipe(hPipe, NULL, 0, NULL, &avail, NULL) && avail > 0) {
    printf("%lu bytes waiting\n", avail);
    /* now actually read with ReadFile */
}
```
