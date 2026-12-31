---
name: WriteFile
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Writes the data in your buffer into an open file.
  It starts writing where the file pointer is, and the pointer advances by however much was written.
why_use: >-
  Writing logs, saving data, producing output — all of it goes through here.
  The handle must be opened with GENERIC_WRITE.
related: [CreateFileW, ReadFile, CloseHandle, FlushFileBuffers, SetFilePointerEx]
pitfalls:
  - "Check the number of bytes written (lpNumberOfBytesWritten). If the disk is full it can come back having written less than you asked."
  - "WriteFile returning does not mean the data is really on disk yet — it may only be in the cache. Call FlushFileBuffers to be sure."
keywords: [write, file, buffer, log]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteFile(
  HANDLE       hFile,
  LPCVOID      lpBuffer,
  DWORD        nNumberOfBytesToWrite,
  LPDWORD      lpNumberOfBytesWritten,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file — from CreateFileW (must be opened with GENERIC_WRITE) |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPCVOID | The buffer holding the data to write |
| nNumberOfBytesToWrite | <span class="sal sal-in">[in]</span> | DWORD | How many bytes to write |
| lpNumberOfBytesWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Tells you how many bytes were actually written |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | For async I/O. Normally `NULL` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access / related values

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | Access required for ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | Access required for WriteProcessMemory |
| `PROCESS_VM_OPERATION` | `0x0008` | Permission to modify memory |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | Only part of it was copied |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | Reached the end of the file |

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hFile`** — a file handle. Where it comes from: CreateFileW. Required access: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not modify it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `LPOVERLAPPED` | Address of the struct for async I/O — the pattern where the call returns before the work finishes and you are notified later. Normally `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A place in memory where data is held temporarily. Its size must be set in advance; if it is too small the data is cut off / overflows |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure. A full disk tends to fail with something like `ERROR_DISK_FULL` (112).

## Example

```c
const char *msg = "hello\n";
DWORD written = 0;
if (!WriteFile(h, msg, (DWORD)strlen(msg), &written, NULL)) {
    printf("fail: %lu\n", GetLastError());
}
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Because this API does the work of writing data into a file, ransomware uses it to overwrite the original file with encrypted data and destroy the original (T1486). Droppers also use it when writing the next payload file to disk, and there is also overwriting log and evidence files to cover tracks (Indicator Removal, T1070).

**Defender view** — What a defender should watch — Sysmon Event 11 (FileCreate), many files changing within a short time, files overwritten with high-entropy data, and Security Event 4663 (if file access auditing is on).

Defense — keep the EDR's ransomware behavior detection on and keep versioned backups of important files.
