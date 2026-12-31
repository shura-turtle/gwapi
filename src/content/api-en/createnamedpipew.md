---
name: CreateNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Creates the server end of a named pipe. A pipe is a channel Windows
  provides for two programs to send/receive data between each other.
  Because it has a name, another program can connect using that name.
why_use: >-
  One of the most common ways for two programs to talk (IPC) — a service
  and its control program, an app and its helper process, and so on. The
  client side connects by opening the pipe name with CreateFileW.
related: [ConnectNamedPipe, DisconnectNamedPipe, CreateFileW, ReadFile, WriteFile]
pitfalls:
  - "The name must start with the pipe prefix as in the example. Giving just a name fails."
  - "This API only creates the pipe — you still wait separately for a client to connect, with ConnectNamedPipe."
  - "With nMaxInstances set to PIPE_UNLIMITED_INSTANCES, many clients can connect at once. For each one, call CreateNamedPipeW again to create a new instance."
  - "NULL security attributes give only the default rights — clients from another user/session may be unable to connect."
keywords: [named pipe, IPC, create pipe, CreateNamedPipeA, between programs]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateNamedPipeW(
  LPCWSTR               lpName,
  DWORD                 dwOpenMode,
  DWORD                 dwPipeMode,
  DWORD                 nMaxInstances,
  DWORD                 nOutBufferSize,
  DWORD                 nInBufferSize,
  DWORD                 nDefaultTimeOut,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pipe name. Form `\\.\pipe\name` |
| dwOpenMode | <span class="sal sal-in">[in]</span> | DWORD | Read/write — `PIPE_ACCESS_DUPLEX` (both ways), `PIPE_ACCESS_INBOUND` (receive only), `PIPE_ACCESS_OUTBOUND` (send only). Add `FILE_FLAG_OVERLAPPED` for async |
| dwPipeMode | <span class="sal sal-in">[in]</span> | DWORD | `PIPE_TYPE_MESSAGE` sends one message at a time; `PIPE_TYPE_BYTE` sends a data stream. `PIPE_WAIT` / `PIPE_NOWAIT` also go here |
| nMaxInstances | <span class="sal sal-in">[in]</span> | DWORD | Maximum number of clients that can connect at once. `PIPE_UNLIMITED_INSTANCES` (255) also works |
| nOutBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Send buffer size (bytes). 0 = default value |
| nInBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Receive buffer size (bytes). 0 = default value |
| nDefaultTimeOut | <span class="sal sal-in">[in]</span> | DWORD | Default time WaitNamedPipeW waits (milliseconds) |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally `NULL`. Only used to set who may connect |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances values →](/gwapi/en/api/createnamedpipew/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Pipe** | A channel data flows through between two programs. One side writes with WriteFile, the other reads with ReadFile |
| **IPC** | Inter-Process Communication — programs talking to each other |
| **Server / Client** | Whoever creates the pipe and waits is the server; whoever connects by name is the client |
| `HANDLE` | A handle issued by Windows. Not the pipe itself — a number representing it. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `DWORD` | 32-bit unsigned integer. Used for flags |
| **Buffer** | A memory area where data is held temporarily |

## Return value

A pipe handle on success. `INVALID_HANDLE_VALUE` + `GetLastError()` on failure. Close it with `CloseHandle` when done.

## Example

```c
HANDLE hPipe = CreateNamedPipeW(
    L"\\\\.\\pipe\\mypipe",
    PIPE_ACCESS_DUPLEX,
    PIPE_TYPE_MESSAGE | PIPE_READMODE_MESSAGE | PIPE_WAIT,
    PIPE_UNLIMITED_INSTANCES,
    4096, 4096, 0, NULL);
if (hPipe == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* wait for a client to connect */
ConnectNamedPipe(hPipe, NULL);
/* ReadFile / WriteFile can now be used */
```

## Malicious usage

**Attacker view** — As a channel for processes to talk to each other, attackers use named pipes for C2 (command and control) communication and lateral movement (Application Layer Protocol, T1071). The famous pattern is the PsExec style — installing a service on another machine and sending commands / receiving results over a named pipe (SMB/Windows Admin Shares, T1021.002). Pipe names often pretend to be normal program names.

**Defender view** — Strange pipe names in Sysmon Event 17 (PipeCreated), combined with Security Events 7045/4697 (a new service being installed).

Defense — enable Sysmon 17/18 and check new pipe names against a baseline.
