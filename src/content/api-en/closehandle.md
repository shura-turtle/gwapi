---
name: CloseHandle
dll: kernel32.dll
header: handleapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Returns a handle you are done with to Windows. File handles, process
  handles, thread handles — every kind of handle is closed with this.
why_use: >-
  Not closing handles causes resource leaks. With a file, other programs may
  be unable to open or delete it. Make a habit of closing every handle you
  take once you are done with it.
related: [CreateFileW, OpenProcess, ReadFile, WriteFile]
pitfalls:
  - "Closing an already-closed handle (double close) is dangerous — if Windows has reused that number for another handle, you may close someone else's."
  - "Do not call CloseHandle on INVALID_HANDLE_VALUE. That is what CreateFileW returns on failure; there is no handle to close."
  - "The pseudo-handle from GetCurrentProcess() does not need closing."
keywords: [close, handle, leak]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CloseHandle(
  HANDLE hObject
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | HANDLE | The handle to close — file/process/thread/mutex/event, any kind works |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Handle values to watch out for

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `(HANDLE)-1` | Returned when CreateFileW fails — nothing to close |
| `NULL` | `0x0` | Returned when OpenProcess and similar calls fail |
| `GetCurrentProcess()` | `(HANDLE)-1` | Pseudo-handle — do not CloseHandle it |
| `GetCurrentThread()` | `(HANDLE)-2` | Pseudo-handle — do not CloseHandle it |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | This error for a bad handle / double close |

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hObject`** — a handle to a file. Obtained from: CreateFileW (or NtCreateFile/NtOpenFile at the NT level). Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` on success; `FALSE` + `ERROR_INVALID_HANDLE` (6) if the handle is bad.

## Example

```c
HANDLE h = CreateFileW(L"C:\\test.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h != INVALID_HANDLE_VALUE) {
    /* ... use it ... */
    CloseHandle(h);
    h = INVALID_HANDLE_VALUE;  /* mark it so it is not closed again */
}
```
