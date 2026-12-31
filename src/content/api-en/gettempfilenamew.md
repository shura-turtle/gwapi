---
name: GetTempFileNameW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Produces a new temp file name — Windows picks it so the name doesn't clash,
  and creates the file at the same time.
why_use: >-
  When you need a temporary file, you don't have to worry about name clashes.
  Often used together with GetTempPathW.
related: [GetTempPathW, CreateFileW, DeleteFileW]
pitfalls:
  - "Pass uUnique = 0 and it really creates the file — deleting it again with DeleteFileW after use is your responsibility."
  - "The lpTempFileName buffer must be at least MAX_PATH WCHARs."
  - "The prefix only uses 3 characters; give more and it gets cut off."
keywords: [temp file, tmp, unique, GetTempFileNameA]
last_updated: "2026-12-30"
---

## Prototype

```c
UINT GetTempFileNameW(
  LPCWSTR lpPathName,
  LPCWSTR lpPrefixString,
  UINT    uUnique,
  LPWSTR  lpTempFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Temp folder path. Usually given what GetTempPathW returned |
| lpPrefixString | <span class="sal sal-in">[in]</span> | LPCWSTR | Characters at the start of the name. For example `L"gw"` |
| uUnique | <span class="sal sal-in">[in]</span> | UINT | Pass 0 and it picks a name and creates the file. Pass a number and it only produces a name with that number, without creating a file |
| lpTempFileName | <span class="sal sal-out">[out]</span> | LPWSTR | The full file path is put back here (MAX_PATH buffer) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### uUnique values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Windows creates the name and makes the file too |
| `non-zero` | `—` | Only makes a name with that number, doesn't make a file |
| `MAX_PATH` | `0x104 (260)` | Minimum buffer size |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | The address of Unicode text (W = wide, 2 bytes per character). C = constant; the API only reads it, doesn't change it. The text must end with `\0` |
| `UINT` | A 32-bit unsigned integer |
| `LPWSTR` | The address of a buffer for Unicode text. The API writes the text there — you have to give a buffer big enough in advance |
| **Buffer** | A place in memory that holds data temporarily. Its size has to be set in advance; if it isn't big enough the data gets cut off / overflows |

## Return value

On success, the unique number (non-zero); on failure, 0 + `GetLastError()`.

## Example

```c
WCHAR dir[MAX_PATH], file[MAX_PATH];
GetTempPathW(MAX_PATH, dir);
if (GetTempFileNameW(dir, L"gw", 0, file))
    printf("%ls\n", file);   /* ...\\Temp\\gwA1B2.tmp */
```
