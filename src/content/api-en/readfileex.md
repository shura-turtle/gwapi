---
name: ReadFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  An async read — when it finishes, Windows calls a callback function (completion routine). Another way that does not use an event/port.
why_use: >-
  Used when you want to write the work to do after reading as a function. But the callback only runs when the thread is in an alertable wait.
related: [WriteFileEx, ReadFile, GetOverlappedResult, CancelIoEx]
pitfalls:
  - "The callback only runs when the thread is waiting in an alertable wait such as SleepEx/WaitForSingleObjectEx. If normal code is running, the callback does not come — this is the most common mistake."
  - "The handle must be opened with FILE_FLAG_OVERLAPPED. The file position must be put in the OVERLAPPED Offset."
  - "Do not destroy/move the buffer or the OVERLAPPED until the I/O finishes. Inside the callback you can call ReadFileEx again."
keywords: [async read, callback, APC, completion routine]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadFileEx(
  HANDLE                          hFile,
  LPVOID                          lpBuffer,
  DWORD                           nNumberOfBytesToRead,
  LPOVERLAPPED                    lpOverlapped,
  LPOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | A handle opened with FILE_FLAG_OVERLAPPED |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the data |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Maximum bytes to read |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> | LPOVERLAPPED | OVERLAPPED struct containing the Offset |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> | function pointer | Callback to call when done |

## Values

**[Callback form Values →](/gwapi/en/api/readfileex/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — it is a number saying "I will use this". A different type cannot be mixed in even if the number matches. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `OVERLAPPED` | A struct recording that an async (overlapped) I/O has been started. `Offset/OffsetHigh` = file position, `hEvent` = event notified when done. Do not destroy/move the struct or buffer until the I/O finishes |
| **APC / Completion routine** | A callback Windows calls while the thread is in an alertable wait |
| **Alertable wait** | A state of waiting to receive callbacks, like SleepEx(TRUE) |

## Return value

`TRUE` if it could start (not that it has finished). On failure `FALSE` + `GetLastError()`. The real answer is in the callback.

## Example

```c
VOID WINAPI Done(DWORD err, DWORD bytes, LPOVERLAPPED ov) {
    printf("read %lu bytes, err=%lu\n", bytes, err);
}
OVERLAPPED ov = {0};
ReadFileEx(hFile, buf, sizeof(buf), &ov, Done);
/* wait in an alertable wait for the callback to come */
SleepEx(INFINITE, TRUE);
```
