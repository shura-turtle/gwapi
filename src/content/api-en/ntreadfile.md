---
name: NtReadFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of ReadFile. It reads data from a file/device and can control async I/O, APCs, and events.
why_use: >-
  When you need async / APC I/O. Normally just use ReadFile.
related: [NtWriteFile, NtCreateFile]
pitfalls:
  - "Documented alternative: ReadFile."
  - "IO_STATUS_BLOCK: contains Status + Information — Information is the byte count."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwReadFile is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, read file, io_status_block]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReadFile(
  HANDLE           FileHandle,
  HANDLE           Event,
  PIO_APC_ROUTINE  ApcRoutine,
  PVOID            ApcContext,
  PIO_STATUS_BLOCK IoStatusBlock,
  PVOID            Buffer,
  ULONG            Length,
  PLARGE_INTEGER   ByteOffset,
  PULONG           Key
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file to read — obtained from NtCreateFile / NtOpenFile |
| Event | <span class="sal sal-in">[in]</span> | HANDLE | Event to signal when the async operation completes; NULL for synchronous use |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | APC callback — normally NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Information = the number of bytes actually read |
| Buffer | <span class="sal sal-out">[out]</span> | PVOID | Buffer to receive the data |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Number of bytes to read |
| ByteOffset | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Where to start reading. NULL means the current position |
| Key | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Normally NULL |

## Values

**[Return value Values →](/gwapi/en/api/ntreadfile/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`FileHandle`** — a file handle. Obtained from: NtOpenFile. Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **`Event`** — an object handle. Obtained from: the relevant create/open API. Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numeric value happens to match.
- Close it when done — normally CloseHandle; RegCloseKey for registry keys, CloseServiceHandle for services, closesocket for sockets. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status and the number of bytes read/written |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `PLARGE_INTEGER` | The address of a 64-bit integer (LARGE_INTEGER) — for large numbers such as file sizes and file pointers |
| `PULONG` | The address of a ULONG variable — where the result is written |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. It is not a Win32 error code |
| **Buffer** | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, data is truncated or overflows |
| **Callback** | A function you wrote that Windows calls back when the time comes. You give it the address; Windows calls it |
| **APC** | Asynchronous Procedure Call — putting a function into a thread's work queue. It runs only when the thread reaches an alertable wait |
| **Context** | All of a thread's CPU register values collected together. Used to see or change where a stopped thread is |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0x00000103 STATUS_PENDING | Async I/O has started and has not finished yet |
| 0xC0000011 STATUS_END_OF_FILE | End of file reached |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
