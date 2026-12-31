---
name: DisconnectNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Disconnects the current client from the server side.
  The pipe instance itself remains, so you can wait for the next client
  again with ConnectNamedPipe.
why_use: >-
  After talking with one client, you disconnect with this and accept the
  next one. If you want to close the pipe completely, use CloseHandle.
related: [CreateNamedPipeW, ConnectNamedPipe, CloseHandle]
pitfalls:
  - "If unread data remains in the pipe, it disappears as soon as you disconnect. Disconnect after the client has read it."
  - "After disconnecting, the client's ReadFile fails with ERROR_BROKEN_PIPE (109) — handle this in the client code as a normal ending."
keywords: [named pipe, disconnect, ERROR_BROKEN_PIPE]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DisconnectNamedPipe(
  HANDLE hNamedPipe
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | The server pipe handle returned by CreateNamedPipeW |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/en/api/disconnectnamedpipe/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| **Instance** | Each server end of a single pipe name. Each client takes one instance |
| `BOOL` | A true/false value |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`.

## Example

```c
for (;;) {
    ConnectNamedPipe(hPipe, NULL);   /* wait for a client */
    /* ... talk with ReadFile / WriteFile ... */
    FlushFileBuffers(hPipe);         /* wait until the client has read */
    DisconnectNamedPipe(hPipe);      /* disconnect, wait for the next one */
}
```
