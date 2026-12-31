---
name: FlushFileBuffers
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Forces data written with WriteFile out of the cache and onto disk
  right now, instead of leaving it in the cache.
why_use: >-
  For important data — accounts, a database — that must not be lost
  even if the power goes out. Not needed for ordinary files.
related: [WriteFile, CreateFileW, FlushViewOfFile]
pitfalls:
  - "It is slow — it has to wait for the disk. Don't call it repeatedly in a loop."
  - "The handle must have been opened with GENERIC_WRITE."
  - "Called on a pipe handle, it waits until the client has read the data — a different meaning."
keywords: [flush, fsync, cache, disk, durability]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FlushFileBuffers(
  HANDLE hFile
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of a file opened with CreateFileW |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `GENERIC_WRITE` | `0x40000000` | The handle must have been opened with write access |

## Terms

### Handle details

A handle is a handle issued by Windows — not the object itself. On this page —

- **`hFile`** — handle of the file. Obtained from: CreateFileW (on NT, NtCreateFile/NtOpenFile). Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected causes an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WriteFile(h, data, len, &written, NULL);
FlushFileBuffers(h);   /* continue only once it is really on disk */
```
