---
name: NtQueryVolumeInformationFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Queries information about the volume (drive) a file is on — free space, file system name (NTFS or FAT), volume label, sector size, etc."
why_use: "When you need volume information from a handle without knowing the drive letter, or need details such as sector size."
related: [NtQueryInformationFile, NtFsControlFile, NtCreateFile]
pitfalls:
  - "Documented alternative: GetVolumeInformationW (label/serial/file system) and GetDiskFreeSpaceExW (free space) — the documented way, queried by path."
  - "FS_INFORMATION_CLASS starts at 1 (not 0) — do not confuse it with FILE_INFORMATION_CLASS."
  - "Free space is returned in allocation units (clusters) — multiply by SectorsPerAllocationUnit × BytesPerSector to get bytes."
  - "FileFsLabelInformation is not for querying (it is set-only) — querying it with this function fails."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryVolumeInformationFile is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, volume, free space, ntfs]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryVolumeInformationFile(
  HANDLE               FileHandle,
  PIO_STATUS_BLOCK     IoStatusBlock,
  PVOID                FsInformation,
  ULONG                Length,
  FS_INFORMATION_CLASS FsInformationClass
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of any file/folder on that volume (opening the volume itself also works) |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result details |
| FsInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer where the answer is placed — the struct differs by class |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) |
| FsInformationClass | <span class="sal sal-in">[in]</span> | FS_INFORMATION_CLASS | What to ask — see the values below |

## Values

**[FsInformationClass Values →](/gwapi/en/api/ntqueryvolumeinformationfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status (Status) and the number of bytes read/written (Information) |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | A 32-bit unsigned integer. NT APIs use it where Win32 uses DWORD |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Buffer` | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Answer received |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Buffer too small (e.g. a long label) |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Invalid class |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | A class not available on this device/volume |

## Example

```c
FILE_FS_SIZE_INFORMATION size;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtQueryVolumeInformationFile(hFile, &iosb, &size,
    sizeof(size), FileFsSizeInformation);
if (NT_SUCCESS(st)) {
    ULONGLONG cluster = (ULONGLONG)size.SectorsPerAllocationUnit
                      * size.BytesPerSector;
    ULONGLONG freeBytes = size.AvailableAllocationUnits.QuadPart * cluster;
}
```
