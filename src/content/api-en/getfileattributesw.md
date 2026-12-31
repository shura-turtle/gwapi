---
name: GetFileAttributesW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Asks for a file/folder's attributes — whether it is a folder, read-only,
  or hidden. Also commonly used to check whether a file exists.
why_use: >-
  Quickly checking whether a file exists, or telling whether it is a folder.
  No need to open a handle; just pass the path.
related: [SetFileAttributesW, FindFirstFileW, CreateFileW]
pitfalls:
  - "On failure it returns INVALID_FILE_ATTRIBUTES (0xFFFFFFFF) — not 0."
  - "To check whether a file exists, CreateFileW / GetFileAttributesExW is usually more reliable than this — access denied and not-exists can be confused."
keywords: [attributes, exists, is folder, read-only, hidden, GetFileAttributesA]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetFileAttributesW(
  LPCWSTR lpFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Path of the file/folder to check |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/en/api/getfileattributesw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Flags** | Options switched on/off one bit at a time. Combine them with `\|` (OR), for example `GENERIC_READ \| GENERIC_WRITE` |

## Return value

Returns the attribute flags combined with `|`. The main flags —

| Flag | Meaning |
|---|---|
| `FILE_ATTRIBUTE_DIRECTORY` (0x10) | It is a folder |
| `FILE_ATTRIBUTE_READONLY` (0x1) | Read-only — cannot be modified/deleted |
| `FILE_ATTRIBUTE_HIDDEN` (0x2) | Hidden file |
| `FILE_ATTRIBUTE_SYSTEM` (0x4) | System file |
| `FILE_ATTRIBUTE_ARCHIVE` (0x20) | Archive bit — for backup |

On failure, `INVALID_FILE_ATTRIBUTES` + `GetLastError()`.

## Example

```c
DWORD a = GetFileAttributesW(L"C:\\data");
if (a == INVALID_FILE_ATTRIBUTES)
    printf("not found: %lu\n", GetLastError());
else if (a & FILE_ATTRIBUTE_DIRECTORY)
    printf("folder\n");
```
