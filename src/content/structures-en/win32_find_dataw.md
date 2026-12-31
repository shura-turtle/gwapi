---
name: WIN32_FIND_DATAW
header: minwinbase.h (Windows.h)
summary: >-
  Struct with a file's name, size, times and attributes.
related: [FindFirstFileW, FindNextFileW, GetFileAttributesW]
last_updated: "2026-12-31"
---

Filled by FindFirstFileW / FindNextFileW — the main way to list a directory.

## Definition

```c
typedef struct _WIN32_FIND_DATAW {
  DWORD    dwFileAttributes;
  FILETIME ftCreationTime;
  FILETIME ftLastAccessTime;
  FILETIME ftLastWriteTime;
  DWORD    nFileSizeHigh;
  DWORD    nFileSizeLow;
  DWORD    dwReserved0;
  DWORD    dwReserved1;
  WCHAR    cFileName[MAX_PATH];        // 260
  WCHAR    cAlternateFileName[14];     // 8.3 name
} WIN32_FIND_DATAW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwFileAttributes` | DWORD | FILE_ATTRIBUTE_* — DIRECTORY (0x10), HIDDEN, etc. |
| `ftCreationTime` | FILETIME | Creation time (UTC) |
| `ftLastAccessTime` | FILETIME | Last access time (UTC) |
| `ftLastWriteTime` | FILETIME | Last write time (UTC) |
| `nFileSizeHigh / nFileSizeLow` | DWORD | File size as 64-bit in two parts — (high<<32)|low |
| `dwReserved0 / dwReserved1` | DWORD | Reserved (may hold a reparse tag) |
| `cFileName` | WCHAR[260] | File name (no path) |
| `cAlternateFileName` | WCHAR[14] | 8.3 short name |

## Pitfalls

- `.` and `..` entries appear — skip them when recursing.
- Using only nFileSizeLow breaks files over 4GB.
