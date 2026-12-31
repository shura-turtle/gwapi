---
name: GetFileAttributesExW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Reads a file or folder's attributes, size, and creation/access/write times from its path, without opening a handle.
why_use: >-
  When you need existence plus details in one call, it gives more than GetFileAttributesW.
related: [GetFileAttributesW, SetFileAttributesW, FindFirstFileW]
pitfalls:
  - "lpFileInformation must be a full WIN32_FILE_ATTRIBUTE_DATA — too small corrupts memory."
  - "Tell 'not found' from 'access denied' with GetLastError() — FALSE alone mixes them up."
keywords: [attributes, file size, timestamp, GetFileAttributesExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetFileAttributesExW(
  LPCWSTR                 lpFileName,
  GET_FILEEX_INFO_LEVELS  fInfoLevelId,
  LPVOID                  lpFileInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the file/folder to check |
| fInfoLevelId | <span class="sal sal-in">[in]</span> | GET_FILEEX_INFO_LEVELS | Which information you want — normally `GetFileExInfoStandard` |
| lpFileInformation | <span class="sal sal-out">[out]</span> | LPVOID | Address of a `WIN32_FILE_ATTRIBUTE_DATA` that receives the answer |

## Values

**[fInfoLevelId, dwFileAttributes Values →](/gwapi/en/api/getfileattributesexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `GET_FILEEX_INFO_LEVELS` | Enum value choosing which information to request |
| `LPVOID` | Address of unspecified type — points at the struct/data you pass |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WIN32_FILE_ATTRIBUTE_DATA d;
if (GetFileAttributesExW(L"C:\\data\\save.dat", GetFileExInfoStandard, &d))
    printf("size low: %lu\n", d.nFileSizeLow);
```

## Malicious usage

**Attacker view** — Malware checks whether target files exist, their size and times, to guess at a sandbox/VM or to record original times before timestomping.

**Defender view** — A process probing many unrelated files in a short burst.

Defense — never treat file times alone as proof of trust; check hashes and signatures.
