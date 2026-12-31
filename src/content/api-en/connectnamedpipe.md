---
name: ConnectNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Waits on the server side until a client connects. Only after a client
  connects can you ReadFile / WriteFile on the pipe.
why_use: >-
  CreateNamedPipeW only builds the pipe. To actually start talking, you
  wait with this API until a client arrives. When one client finishes,
  DisconnectNamedPipe and wait for the next.
related: [CreateNamedPipeW, DisconnectNamedPipe, ReadFile, WriteFile]
pitfalls:
  - "If the client connected before you started waiting, it returns FALSE with GetLastError ERROR_PIPE_CONNECTED (535) — that is not a failure, it means already connected. Treat this case as success."
  - "Passing NULL for lpOverlapped blocks here until a client arrives. Use overlapped (async) if you want to do other work."
keywords: [named pipe, wait for client, ERROR_PIPE_CONNECTED]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ConnectNamedPipe(
  HANDLE       hNamedPipe,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | The server pipe handle returned by CreateNamedPipeW |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Address of an `OVERLAPPED` struct to wait asynchronously, or `NULL` to block |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances values →](/gwapi/en/api/connectnamedpipe/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPOVERLAPPED` | Address of the struct for async I/O. The way to say "don't wait, notify me later" |
| **Async** | Starting work and continuing with other work before it finishes |
| `BOOL` | True/false value |

## Return value

`TRUE` once connected. On `FALSE`, check `GetLastError()` — `ERROR_PIPE_CONNECTED` (535) means the client connected first and you can carry on.

## Example

```c
BOOL ok = ConnectNamedPipe(hPipe, NULL);
if (!ok && GetLastError() != ERROR_PIPE_CONNECTED) {
    printf("connect fail: %lu\n", GetLastError());
    return 1;
}
/* client connected — ReadFile(hPipe, ...) can start */
```

## Malicious usage

**Attacker view** — As the API a pipe server uses to wait for a client, it appears in implants waiting as a C2 server — receiving and running commands only when another machine or process connects over the pipe (T1071). In PsExec-style lateral movement, the service side also waits this way (T1021.002).

**Defender view** — Unexpected processes connecting in Sysmon Event 18 (PipeConnected); combined with Sysmon 17, it is clear who created the pipe and who connected.

Defense — send Sysmon 17/18 logs to a SIEM and alert on unusual pipe communication.
