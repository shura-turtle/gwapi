---
name: LockFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Locks a region of a file — prevents another process from
  reading/writing the region you have locked.
why_use: >-
  So that two programs do not modify the same file at the same time
  and corrupt the data. Used in database-like files.
related: [UnlockFileEx, CreateFileW, ReadFile, WriteFile]
pitfalls:
  - "You must pass an OVERLAPPED struct — NULL is not allowed. The offset goes inside it."
  - "Without LOCKFILE_FAIL_IMMEDIATELY it waits until it gets the lock — the program can appear to hang."
  - "The lock is released automatically when the process closes."
keywords: [lock, file lock, exclusive, shared]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LockFileEx(
  HANDLE       hFile,
  DWORD        dwFlags,
  DWORD        dwReserved,
  DWORD        nNumberOfBytesToLockLow,
  DWORD        nNumberOfBytesToLockHigh,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the open file — from CreateFileW |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOCKFILE_EXCLUSIVE_LOCK` = only I will use it. `LOCKFILE_FAIL_IMMEDIATELY` = if it cannot be obtained, fail immediately without waiting. 0 = shared lock (many can read) |
| dwReserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | Pass only 0 |
| nNumberOfBytesToLockLow / High | <span class="sal sal-in">[in]</span> | DWORD | Number of bytes to lock (a 64-bit value split in two) |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | Put the offset where the lock starts in `Offset` / `OffsetHigh` |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### dwFlags — LOCKFILE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `LOCKFILE_FAIL_IMMEDIATELY` | `0x00000001` | If it cannot be obtained, fail immediately without waiting |
| `LOCKFILE_EXCLUSIVE_LOCK` | `0x00000002` | Lock for yourself alone (exclusive) |

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hFile`** — handle to a file. Obtained from: CreateFileW. Required access: only the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPOVERLAPPED` | Address of a struct for async I/O — the pattern where it returns before the work is done and notifies you later. Normally `NULL` |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()`. With fail-immediately, failing to get the lock gives `ERROR_LOCK_VIOLATION` (33).

## Example

```c
OVERLAPPED ov = {0};
ov.Offset = 0;
BOOL ok = LockFileEx(h,
    LOCKFILE_EXCLUSIVE_LOCK | LOCKFILE_FAIL_IMMEDIATELY,
    0, 1024, 0, &ov);
if (!ok) printf("locked by other: %lu\n", GetLastError());
```
