---
name: NtClose
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of CloseHandle. Closes a handle.
why_use: >-
  When you want to bypass Win32. Normally just CloseHandle.
related: [NtOpenProcess, NtDuplicateObject]
pitfalls:
  - "Documented alternative: CloseHandle."
  - "The pseudo-handle (HANDLE)-1 does not need closing."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwClose is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, close handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtClose(
  HANDLE Handle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-in">[in]</span> | HANDLE | The handle to close |

## Values

**[Return value Values →](/gwapi/en/api/ntclose/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`Handle`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
