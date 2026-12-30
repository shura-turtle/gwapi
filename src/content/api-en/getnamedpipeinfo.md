---
name: GetNamedPipeInfo
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Tells you about a pipe — whether it's the server side or the client side, message mode or byte mode, the buffer sizes, and the maximum number of instances.
why_use: >-
  To check what kind of pipe a handle someone gave you is, or to confirm that the one you created is right.
related: [CreateNamedPipeW, PeekNamedPipe, ConnectNamedPipe]
pitfalls:
  - "lpFlags is bits combined together — you only know if it's the server by testing (flags & PIPE_SERVER_END). Comparing with == against a single value will be wrong."
  - "Outputs you don't need can be given as NULL."
  - "This only tells you the pipe's shape, not how much data there is — that's PeekNamedPipe."
keywords: [pipe info, server client, message byte]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetNamedPipeInfo(
  HANDLE  hNamedPipe,
  LPDWORD lpFlags,
  LPDWORD lpOutBufferSize,
  LPDWORD lpInBufferSize,
  LPDWORD lpMaxInstances
);
```

## Parameters

| Parameter | Type | Meaning |
|---|---|---|
| hNamedPipe | HANDLE | Pipe handle |
| lpFlags | LPDWORD | PIPE_* flags (table below) |
| lpOutBufferSize | LPDWORD | Buffer size for sending |
| lpInBufferSize | LPDWORD | Buffer size for receiving |
| lpMaxInstances | LPDWORD | Maximum number of instances |

## Values

**[Pipe flag Values →](/gwapi/en/api/getnamedpipeinfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Pipe** | A path data flows along between two programs. One side WriteFile, the other side ReadFile |
| `HANDLE` | A handle given by Windows. Not the thing itself — a number that says "I'll use this one". Handles of different types can't be mixed even if the numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPDWORD` | The address of a DWORD variable — for writing the answer into. `NULL` if not needed |

## Return value

`TRUE` on success. On failure, `FALSE` + `GetLastError()`.

## Example

```c
DWORD flags = 0, outSize = 0, inSize = 0, maxInst = 0;
if (GetNamedPipeInfo(hPipe, &flags, &outSize, &inSize, &maxInst)) {
    printf("server=%d message=%d out=%lu in=%lu max=%lu\n",
           (flags & PIPE_SERVER_END) != 0,
           (flags & PIPE_TYPE_MESSAGE) != 0, outSize, inSize, maxInst);
}
```
