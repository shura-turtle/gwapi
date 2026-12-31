---
name: TransactNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Sends data once and reads a reply once over an already-connected pipe —
  two steps done by a single API. It is a WriteFile + ReadFile pair
  rolled into one.
why_use: >-
  Shortens the code in client/server setups that talk in a
  question-and-answer pattern. Unlike CallNamedPipeW, this works on an
  already-connected handle and does not break the connection — you can
  keep asking.
related: [CallNamedPipeW, CreateNamedPipeW, ReadFile, WriteFile]
pitfalls:
  - "The pipe must be message type, and the client side must also use message read mode (PIPE_READMODE_MESSAGE). It fails in byte mode."
  - "If the reply buffer is too small you get ERROR_MORE_DATA (234) and must read the rest with ReadFile."
keywords: [named pipe, question answer, transact, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TransactNamedPipe(
  HANDLE       hNamedPipe,
  LPVOID       lpInBuffer,
  DWORD        nInBufferSize,
  LPVOID       lpOutBuffer,
  DWORD        nOutBufferSize,
  LPDWORD      lpBytesRead,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | Connected pipe handle (works on both the server and client side) |
| lpInBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Data to send |
| nInBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Size of the data to send (bytes) |
| lpOutBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the reply |
| nOutBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Size of the reply buffer (bytes) |
| lpBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | Returns how many reply bytes were actually received |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Struct address if you want async, otherwise `NULL` |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/en/api/transactnamedpipe/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `LPDWORD` | Address of the place where a `DWORD` value goes. The API writes the answer there |
| `LPOVERLAPPED` | Address of the struct for async I/O. Normally `NULL` |
| `DWORD` | 32-bit unsigned integer |

## Return value

`TRUE` on success, with the reply received. On failure, `FALSE` + `GetLastError()`.

## Example

```c
/* hPipe is a client handle already connected with CreateFileW */
char reply[256];
DWORD read = 0;
const char *msg = "status?";
if (TransactNamedPipe(hPipe, (LPVOID)msg, (DWORD)strlen(msg) + 1,
                      reply, sizeof(reply), &read, NULL)) {
    printf("reply: %s\n", reply);
}
/* You can ask the next question without closing the handle */
```
