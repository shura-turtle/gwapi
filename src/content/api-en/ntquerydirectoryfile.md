---
name: NtQueryDirectoryFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Reads many entries of a folder's file listing at once. This is what FindFirstFileW/FindNextFileW use underneath — Win32 returns them one by one, but this fills a buffer with many entries."
why_use: "When you want to list a folder with many files quickly (file managers, scanners). For a normal program, FindFirstFileW is enough."
related: [NtCreateFile, NtQueryInformationFile, FindFirstFileW, FindNextFileW]
pitfalls:
  - "Documented alternative: FindFirstFileW / FindNextFileW (one at a time) or GetFileInformationByHandleEx(FileIdBothDirectoryInfo) — the latter is documented and is a wrapper over this NT function."
  - "Walk the entries in the buffer using NextEntryOffset — do not step by struct size. The name is not null-terminated; read it using FileNameLength (bytes)."
  - "RestartScan=TRUE on the first call, FALSE on later calls. STATUS_NO_MORE_FILES (0x80000006) means the listing is finished — it is not an error."
  - "A FileName pattern (e.g. *.txt) can only be given on the first call and cannot be changed later. Without a pattern everything is returned (. and .. may be included)."
  - "The folder handle must be opened with FILE_LIST_DIRECTORY | SYNCHRONIZE."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before use. ZwQueryDirectoryFile is the kernel-mode name and is identical in user mode (both point to the same stub in ntdll)."
keywords: [undocumented, ntdll, directory, list files, folder, file list]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryDirectoryFile(
  HANDLE                 FileHandle,
  HANDLE                 Event,
  PIO_APC_ROUTINE        ApcRoutine,
  PVOID                  ApcContext,
  PIO_STATUS_BLOCK       IoStatusBlock,
  PVOID                  FileInformation,
  ULONG                  Length,
  FILE_INFORMATION_CLASS FileInformationClass,
  BOOLEAN                ReturnSingleEntry,
  PUNICODE_STRING        FileName,
  BOOLEAN                RestartScan
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the folder — opened with NtCreateFile including FILE_LIST_DIRECTORY |
| Event | <span class="sal sal-in">[in]</span> | HANDLE | Event to signal when async I/O completes; NULL for synchronous use |
| ApcRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE | Callback to call on completion; normally NULL |
| ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID | Your own data passed back to the callback; normally NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result details — Information is the number of bytes written into the buffer |
| FileInformation | <span class="sal sal-out">[out]</span> | PVOID | Buffer the entries are placed into (allocated by you) |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer size (bytes) — the bigger it is, the more you get at once (around 64KB is good) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | What entry format you want — see the values below (only directory classes are valid) |
| ReturnSingleEntry | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE returns just one entry (FindNextFile style); FALSE returns as many as fit |
| FileName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUNICODE_STRING | Pattern to search for (e.g. *.txt); NULL if you want everything |
| RestartScan | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE restarts the listing from the beginning; FALSE continues from where it stopped |

## Values

**[FileInformationClass, important fields inside the entry struct Values →](/gwapi/en/api/ntquerydirectoryfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the object itself — just a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | The address of the struct where an NT I/O API writes back the status (Status) and the number of bytes read/written (Information) |
| `PUNICODE_STRING` | The address of a UNICODE_STRING struct — it has Length (bytes, no null), MaximumLength, and Buffer (WCHAR*). Prepare it with RtlInitUnicodeString |
| `BOOLEAN` | A 1-byte true/false value. Unlike Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | The status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative value (0xC.../0x8...) = error. It is not a Win32 error code — test it with NT_SUCCESS(status) |
| `Buffer` | A memory area that temporarily holds data. Its size must be set in advance; if it is too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |
| `APC` | Asynchronous Procedure Call — a callback invoked when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | The entries are in the buffer |
| 0x80000006 STATUS_NO_MORE_FILES | Listing finished / nothing else matches the pattern — the normal end |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | The buffer cannot even hold one entry — make it bigger and call again |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | You passed something that is not a directory class |
| 0xC0000022 STATUS_ACCESS_DENIED | FILE_LIST_DIRECTORY access is missing |

## Example

```c
// hDir = folder handle opened with NtCreateFile
BYTE buf[65536];
IO_STATUS_BLOCK iosb;
BOOLEAN restart = TRUE;
for (;;) {
    NTSTATUS st = NtQueryDirectoryFile(hDir, NULL, NULL, NULL, &iosb,
        buf, sizeof(buf), FileBothDirectoryInformation,
        FALSE, NULL, restart);
    restart = FALSE;
    if (st == STATUS_NO_MORE_FILES) break;
    if (!NT_SUCCESS(st)) break; // error
    for (BYTE *p = buf;;) {
        FILE_BOTH_DIR_INFORMATION *e = (FILE_BOTH_DIR_INFORMATION *)p;
        // read the name using e->FileName and e->FileNameLength (bytes)
        if (e->NextEntryOffset == 0) break;
        p += e->NextEntryOffset;
    }
}
```
