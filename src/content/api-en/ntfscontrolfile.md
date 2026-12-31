---
name: NtFsControlFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Sends a special command (FSCTL) to the file system — read a reparse point, make a sparse file, read the USN journal, lock a volume, etc. The file-system-specific form of DeviceIoControl."
why_use: "Advanced file work such as reading a symlink/junction target from a handle, sparse files, and watching file changes with the USN change journal."
related: [NtDeviceIoControlFile, NtCreateFile, NtQueryInformationFile]
pitfalls:
  - "Documented alternative: DeviceIoControl — documented, and it sends FSCTL codes too. Normally just use that."
  - "The input/output struct layout is completely different per FSCTL code — carefully check each code's struct before using."
  - "Some FSCTLs need admin privilege (volume lock, USN journal) — you may get STATUS_ACCESS_DENIED / PRIVILEGE_NOT_HELD."
  - "If it goes async, STATUS_PENDING (0x103) comes back and IoStatusBlock must be checked later — this does not happen with a synchronous handle."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwFsControlFile is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, fsctl, reparse point, usn journal, sparse]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtFsControlFile(
  HANDLE          FileHandle,
  HANDLE          Event,
  PIO_APC_ROUTINE ApcRoutine,
  PVOID           ApcContext,
  PIO_STATUS_BLOCK IoStatusBlock,
  ULONG           FsControlCode,
  PVOID           InputBuffer,
  ULONG           InputBufferLength,
  PVOID           OutputBuffer,
  ULONG           OutputBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file/folder/volume |
| Event | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Event signaled when async completes; normally NULL |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | Callback and its context; normally NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result — Information is the output byte count |
| FsControlCode | <span class="sal sal-in">[in]</span> | ULONG | FSCTL_* command code — see the values below |
| InputBuffer / InputBufferLength | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID / ULONG | Data to send with the command and its size; NULL / 0 if not needed |
| OutputBuffer / OutputBufferLength | <span class="sal sal-inout">[in, out]</span> | PVOID / ULONG | Buffer the answer is put into and its size |

## Values

**[FsControlCode Values →](/gwapi/en/api/ntfscontrolfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | Address of the struct where NT I/O APIs write back the status (Status) and the number of bytes read/written (Information) |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |
| `APC` | Asynchronous Procedure Call — a callback invoked interruptingly when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Command finished |
| 0x00000103 STATUS_PENDING | Async operation in progress — wait for the event/APC |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | This handle/file system does not know this FSCTL |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer is too small |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient privilege/access |

## Example

```c
// reading a symlink/junction target
BYTE buf[4096];
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtFsControlFile(hLink, NULL, NULL, NULL, &iosb,
    FSCTL_GET_REPARSE_POINT, NULL, 0, buf, sizeof(buf));
if (NT_SUCCESS(st)) {
    REPARSE_DATA_BUFFER *r = (REPARSE_DATA_BUFFER *)buf;
    // r->ReparseTag, r->SymbolicLinkReparseBuffer.PathBuffer ...
}
```
