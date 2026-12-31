---
name: WriteFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Async writing — when it finishes, Windows calls your callback function. The partner of ReadFileEx.
why_use: >-
  Used when you want to write with a callback, in the pattern where the next step continues only after the write finishes.
related: [ReadFileEx, WriteFile, GetOverlappedResult, CancelIoEx]
pitfalls:
  - "The callback only runs while you are waiting in an alertable wait (SleepEx(TRUE), etc.)."
  - "The handle must be opened with FILE_FLAG_OVERLAPPED, and the file position goes in the OVERLAPPED Offset."
  - "Do not change/delete the data in the buffer until the I/O finishes — Windows may still be reading it."
keywords: [async write, callback, APC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteFileEx(
  HANDLE                          hFile,
  LPCVOID                         lpBuffer,
  DWORD                           nNumberOfBytesToWrite,
  LPOVERLAPPED                    lpOverlapped,
  LPOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle opened with FILE_FLAG_OVERLAPPED |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPCVOID | The buffer holding the data to write |
| nNumberOfBytesToWrite | <span class="sal sal-in">[in]</span> | DWORD | Number of bytes to write |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> | LPOVERLAPPED | OVERLAPPED carrying the Offset |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> | function pointer | Callback to call when it finishes |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related values

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Says create a new port / returned on failure |
| `INFINITE` | `0xFFFFFFFF` | Wait with no limit |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress, not finished yet |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | The overlapped I/O has not finished yet |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Flag in CreateFileW to open for async |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the object itself — a number saying "I will use this". If the type differs, it cannot be mixed even if the numbers match. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | The struct that records that an async (overlapped) I/O has been started. `Offset/OffsetHigh` = file position, `hEvent` = the event that notifies you when it finishes. Do not delete/move the struct or buffer until the I/O finishes |
| **APC / Completion routine** | A callback that is called in while you are in an alertable wait |

## Return value

`TRUE` if it could be started. On failure, `FALSE` + `GetLastError()`. The amount actually written is in the callback.

## Example

```c
VOID WINAPI Done(DWORD err, DWORD bytes, LPOVERLAPPED ov) {
    printf("wrote %lu, err=%lu\n", bytes, err);
}
OVERLAPPED ov = {0};
WriteFileEx(hFile, data, len, &ov, Done);
SleepEx(INFINITE, TRUE); /* wait for the callback */
```
