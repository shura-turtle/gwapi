---
name: ReadFile
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Reads data from an open file (or pipe/device) into your buffer.
  The file pointer remembers where to read from — as you read, the pointer moves forward.
why_use: >-
  After getting a handle with CreateFileW, use this to actually get the data.
  You can read it all at once, or read it in pieces.
related: [CreateFileW, WriteFile, CloseHandle, SetFilePointerEx, GetFileSizeEx]
pitfalls:
  - "Always check the number of bytes read (lpNumberOfBytesRead). If the file ends before you get as much as you asked for, it returns 0 and that is not an error — it means EOF has been reached."
  - "You can only read if the handle was opened with GENERIC_READ. Reading with a write-only handle gives ERROR_ACCESS_DENIED (5)."
keywords: [read, file, buffer, EOF]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadFile(
  HANDLE       hFile,
  LPVOID       lpBuffer,
  DWORD        nNumberOfBytesToRead,
  LPDWORD      lpNumberOfBytesRead,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file — obtained from CreateFileW |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Your buffer that receives the data |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Maximum number of bytes to read |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Reports the number of bytes actually read. Only by looking at this do you know how much you got |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | For async (overlapped) I/O. `NULL` for a normal read |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access / related values

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | The access required for ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | The access required for WriteProcessMemory |
| `PROCESS_VM_OPERATION` | `0x0008` | Permission to modify memory |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | Only part of it was copied |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is still in progress (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | The end of the file has been reached |

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`hFile`** — a file handle. Where it comes from: CreateFileW. Required rights: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the result number there |
| `LPOVERLAPPED` | The address of a struct for async I/O — the pattern where it returns before the work is done and notifies you later. Normally `NULL` |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

`TRUE` on success. If the file ends, it still returns `TRUE` and bytesRead is `0`. On failure `FALSE` + `GetLastError()`.

## Example

```c
char buf[4096];
DWORD got = 0;
while (ReadFile(h, buf, sizeof(buf), &got, NULL) && got > 0) {
    /* use the got bytes in buf */
}
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Because it is a file-reading API, attackers use it at the stage of reading and collecting documents, config files, and files containing credentials (Data from Local System, T1005). There is also staging the read data in one place before sending it out (Local Data Staging, T1074.001). They also read back their own payload file to extract the next stage.

**Defender view** — An unusual process reading many document folders in succession, Security Event 4663/4656 (for files with SACL auditing enabled), and a lot of data leaving over the network shortly after reading.

Defense — restrict important files with ACLs and monitor outgoing traffic with data loss prevention (DLP).
