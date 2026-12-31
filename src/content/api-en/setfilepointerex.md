---
name: SetFilePointerEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Moves the file pointer — the "where am I now" position inside a file.
  The next ReadFile/WriteFile starts from that position.
why_use: >-
  Reading from the middle of a file, appending at the end, reading again from the start —
  all require moving the pointer. Like seeking in a video player.
related: [ReadFile, WriteFile, CreateFileW, GetFileSizeEx]
pitfalls:
  - "Choosing the wrong FILE_BEGIN / FILE_CURRENT / FILE_END lands you in the wrong place. The offset is counted from that starting point."
  - "The pointer cannot be moved on pipes and sockets — you get ERROR_INVALID_FUNCTION."
keywords: [seek, pointer, move, offset, append]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFilePointerEx(
  HANDLE         hFile,
  LARGE_INTEGER  liDistanceToMove,
  PLARGE_INTEGER lpNewFilePointer,
  DWORD          dwMoveMethod
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file — from CreateFileW |
| liDistanceToMove | <span class="sal sal-in">[in]</span> | LARGE_INTEGER | How far to move (bytes). Negative means backwards |
| lpNewFilePointer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Reports the new position after moving. `NULL` if not needed |
| dwMoveMethod | <span class="sal sal-in">[in]</span> | DWORD | Where to count from — `FILE_BEGIN` from the start, `FILE_CURRENT` from the current position, `FILE_END` from the end |

## Values

All values used on this page are collected here — no need to look elsewhere.

### dwMoveMethod — where to move from

| Name | Hex | Meaning |
|---|---|---|
| `FILE_BEGIN` | `0x0 (0)` | From the start of the file |
| `FILE_CURRENT` | `0x1 (1)` | From the current position |
| `FILE_END` | `0x2 (2)` | From the end of the file (backwards with a negative offset) |
| `INVALID_SET_FILE_POINTER` | `0xFFFFFFFF` | Value returned on failure (must check GetLastError) |

## Terms

### Handle details

A handle is a handle issued by Windows — it is not the object itself. On this page —

- **`hFile`** — handle of the file. Where it comes from: CreateFileW. Required rights: only within the GENERIC_READ/GENERIC_WRITE requested when opening.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LARGE_INTEGER` | 64-bit integer. For large numbers such as file sizes and times |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — large numbers such as file sizes and file pointers |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0, meaning nothing/not provided. As a pointer, it points nowhere |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()`.

## Example

```c
LARGE_INTEGER zero = {0};
/* go back to the start */
SetFilePointerEx(h, zero, NULL, FILE_BEGIN);
/* go to the end (to append) */
SetFilePointerEx(h, zero, NULL, FILE_END);
```
