---
name: SetFileTime
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Sets an open file's creation/access/write times to values you choose.
why_use: >-
  Restoring original times when extracting archives, or matching times during sync.
related: [GetFileTime, SetFileAttributesW, GetFileAttributesExW]
pitfalls:
  - "Pass `NULL` for times you do not change; all `NULL` changes nothing."
  - "The file must be open with write access — a read-only handle fails."
keywords: [file time, timestamp, timestomp, FILETIME]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetFileTime(
  HANDLE         hFile,
  const FILETIME *lpCreationTime,
  const FILETIME *lpLastAccessTime,
  const FILETIME *lpLastWriteTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the open file (write access needed) |
| lpCreationTime | <span class="sal sal-in">[in]</span> | const FILETIME* | New creation time; `NULL` to keep |
| lpLastAccessTime | <span class="sal sal-in">[in]</span> | const FILETIME* | New last-access time; `NULL` to keep |
| lpLastWriteTime | <span class="sal sal-in">[in]</span> | const FILETIME* | New last-write time; `NULL` to keep |

## Values

**[FILETIME Values →](/gwapi/en/api/setfiletime/values/)**

## Terms

### Handle details

hFile — a file handle from CreateFileW, needing GENERIC_WRITE / FILE_WRITE_ATTRIBUTES access. Types cannot be mixed; close with CloseHandle when done.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number saying 'use this one'. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `const FILETIME*` | Address of a FILETIME struct. C = constant; the API only reads it |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
FILETIME t; /* t ကို လိုချင်တဲ့ အချိန်နဲ့ ဖြည့်ထား */
if (!SetFileTime(hFile, NULL, NULL, &t))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — This is the core timestomping API (T1070.006) — malware matches its file's times to an old system file to fool forensic timelines.

**Defender view** — $STANDARD_INFORMATION vs $FILE_NAME time mismatches, and time-change records in the USN journal.

Defense — build timelines from all MFT times, not one file time.
