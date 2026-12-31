---
name: GetFileTime
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Reads the creation, last-access, and last-write times from an open file handle.
why_use: >-
  Backup/sync programs check whether a file changed by its times.
related: [SetFileTime, GetFileAttributesExW, FindFirstFileW]
pitfalls:
  - "Times are UTC FILETIME — convert with FileTimeToSystemTime / to local time for display."
  - "Pass `NULL` for a time you do not need."
keywords: [file time, timestamp, FILETIME]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetFileTime(
  HANDLE     hFile,
  LPFILETIME lpCreationTime,
  LPFILETIME lpLastAccessTime,
  LPFILETIME lpLastWriteTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file |
| lpCreationTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Receives creation time; `NULL` if not needed |
| lpLastAccessTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Receives last-access time; `NULL` if not needed |
| lpLastWriteTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Receives last-write time; `NULL` if not needed |

## Values

**[FILETIME Values →](/gwapi/en/api/getfiletime/values/)**

## Terms

### Handle details

hFile — a file handle from CreateFileW. Reading times needs no special access, but it must be a file handle. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPFILETIME` | Address of a FILETIME struct — receives a time |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
FILETIME write;
if (GetFileTime(hFile, NULL, NULL, &write))
    printf("write: %lu %lu\n", write.dwHighDateTime, write.dwLowDateTime);
```

## Malicious usage

**Attacker view** — Used to record a file's original times before timestomping, or to check how new a target file is (related to T1070.006).

**Defender view** — Defense — do not trust file times alone; cross-check with evidence such as the MFT/USN journal.
