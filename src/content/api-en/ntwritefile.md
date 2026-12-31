---
name: NtWriteFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of WriteFile. It writes data into a file/device.
why_use: >-
  When you need async / APC I/O. Normally just use WriteFile.
related: [NtReadFile, NtCreateFile]
pitfalls:
  - "Documented alternative: WriteFile."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before using it. ZwWriteFile is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, write file, io_status_block]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtWriteFile(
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
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file to write to — obtained from NtCreateFile / NtOpenFile |
| Event | <span class="sal sal-in">[in]</span> | HANDLE | Async event; NULL for synchronous use |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | Normally NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Information = the number of bytes actually written |
| Buffer | <span class="sal sal-in">[in]</span> | PVOID | The data to write |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Number of bytes |
| ByteOffset | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Where to write. NULL = current position |
| Key | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Normally NULL |

## Values

**[Return value Values →](/gwapi/en/api/ntwritefile/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`FileHandle`** — a file handle. Where it comes from: NtOpenFile. Required rights: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **`Event`** — a handle to the object. Where it comes from: the relevant create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `PIO_STATUS_BLOCK` | The address of the struct into which an NT I/O API writes back the status and the number of bytes read/written |
| `ULONG` | A 32-bit unsigned integer. Used in place of DWORD in NT APIs |
| `PLARGE_INTEGER` | The address of a 64-bit integer (LARGE_INTEGER) — for large numbers such as file sizes and file pointers |
| `PULONG` | The address of a ULONG variable — so the result can be written there |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS), a negative value = error. It is not the same as a Win32 error code |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |
| **Context** | All of a thread's CPU register values collected together. Used to see/change where a thread is while it is stopped |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0x00000103 STATUS_PENDING | Async I/O has not finished yet |
| 0xC0000022 STATUS_ACCESS_DENIED | Not enough access. It may be a protected process / a privilege may be required |
| 0xC0000008 STATUS_INVALID_HANDLE | Wrong handle / already closed |
