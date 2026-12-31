---
name: UnlockFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Releases a lock taken with LockFileEx.
  You must pass back exactly the offset and size you locked with.
why_use: >-
  When you have finished editing a file and want to let other processes use it again.
related: [LockFileEx, CloseHandle]
pitfalls:
  - "It fails if the offset/size differ from what you locked."
  - "Closing the handle also releases the lock — but releasing it yourself is clearer."
keywords: [unlock, file lock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnlockFileEx(
  HANDLE       hFile,
  DWORD        dwReserved,
  DWORD        nNumberOfBytesToUnlockLow,
  DWORD        nNumberOfBytesToUnlockHigh,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file — from CreateFileW |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | Just pass 0 |
| nNumberOfBytesToUnlockLow / High | <span class="sal sal-in">[in]</span> | DWORD | Number of bytes to unlock — must match what you locked |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | Struct holding the offset where the lock started |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Related flags

| Name | Hex | Meaning |
|---|---|---|
| `LOCKFILE_FAIL_IMMEDIATELY` | `0x00000001` | In LockFileEx, fail immediately if it cannot be taken |
| `LOCKFILE_EXCLUSIVE_LOCK` | `0x00000002` | Exclusive lock |

## Terms

### Handle details

A handle is something Windows hands you — it is not the object itself. On this page —

- **`hFile`** — a file handle. Where it comes from: CreateFileW. Required access: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPOVERLAPPED` | Address of the struct for async I/O — the pattern where the call returns before the work finishes and you are notified later. Normally `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
OVERLAPPED ov = {0};
UnlockFileEx(h, 0, 1024, 0, &ov);
```
