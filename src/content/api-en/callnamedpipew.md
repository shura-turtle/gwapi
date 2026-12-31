---
name: CallNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  From the client side, in one shot: connect to a pipe, send a question
  (data), read the reply, disconnect — all in a single API.
why_use: >-
  The easiest option for "one question, one answer" IPC. It compresses the
  four steps CreateFileW, WriteFile, ReadFile, CloseHandle into one. For a
  long back-and-forth conversation, connecting yourself is better.
related: [CreateNamedPipeW, WaitNamedPipeW, TransactNamedPipe, CreateFileW]
pitfalls:
  - "The server pipe must be message type (PIPE_TYPE_MESSAGE). It cannot be used with a byte-type pipe."
  - "If the reply buffer is too small it returns FALSE with ERROR_MORE_DATA (234) — lpBytesRead says how much of the reply you already got."
  - "If the pipe is busy, it waits up to nTimeOut. NMPWAIT_WAIT_FOREVER waits without limit."
keywords: [named pipe client, question answer, CallNamedPipeA, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CallNamedPipeW(
  LPCWSTR lpNamedPipeName,
  LPVOID  lpInBuffer,
  DWORD   nInBufferSize,
  LPVOID  lpOutBuffer,
  DWORD   nOutBufferSize,
  LPDWORD lpBytesRead,
  DWORD   nTimeOut
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpNamedPipeName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pipe name. Form: `\\.\pipe\name` (for another machine, `\\computername\pipe\name`) |
| lpInBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Data to send to the server (the question) |
| nInBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Size of data to send (bytes) |
| lpOutBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer to receive the reply |
| nOutBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Reply buffer size (bytes) |
| lpBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | Returns the number of reply bytes actually received |
| nTimeOut | <span class="sal sal-in">[in]</span> | DWORD | Time to wait for the pipe to become free (milliseconds). `NMPWAIT_USE_DEFAULT_WAIT` uses the server's default |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/en/api/callnamedpipew/values/)**

## Terms

| Term | Meaning |
|---|---|
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `LPVOID` | Address that can point to any type (pointer). Used where a data buffer is passed |
| `LPDWORD` | Address of where a `DWORD` value goes. The API writes the result there |
| `DWORD` | 32-bit unsigned integer |
| **Buffer** | A memory area for temporarily holding data |

## Return value

`TRUE` on success, with the reply in the buffer. `FALSE` + `GetLastError()` on failure.

## Example

```c
char reply[256];
DWORD read = 0;
const char *msg = "ping";
if (CallNamedPipeW(L"\\\\.\\pipe\\mypipe",
                   (LPVOID)msg, (DWORD)strlen(msg) + 1,
                   reply, sizeof(reply), &read,
                   NMPWAIT_USE_DEFAULT_WAIT)) {
    printf("reply: %s\n", reply);
} else {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — As a client-side API that connects to a pipe, sends a message, and waits for the reply all at once, lateral movement tools use it to send commands to a service/pipe on another machine (T1021.002). It can also relay C2 commands between two of the attacker's own processes (T1071).

**Defender view** — Pipe connections coming in over the network in Sysmon Event 18 (PipeConnected), and Security Event 5145 (share/pipe access).

Defense — restrict SMB and admin share access to only the machines that need it.
