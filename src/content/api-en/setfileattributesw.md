---
name: SetFileAttributesW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Changes a file's attributes — making it read-only or hidden,
  or removing those attributes again.
why_use: >-
  Keeping a file read-only so it is not edited by accident,
  or clearing read-only before deleting it.
related: [GetFileAttributesW, DeleteFileW, CreateFileW]
pitfalls:
  - "The flags you pass replace the existing ones — if you do not want to lose existing attributes, read them first and combine with |."
  - "FILE_ATTRIBUTE_DIRECTORY cannot be added or removed with this API."
  - "To clear everything, pass FILE_ATTRIBUTE_NORMAL — it cannot be combined with other flags."
keywords: [set attributes, read-only, hidden, SetFileAttributesA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFileAttributesW(
  LPCWSTR lpFileName,
  DWORD   dwFileAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | File/folder path |
| dwFileAttributes | <span class="sal sal-in">[in]</span> | DWORD | The attribute flags to set, e.g. `FILE_ATTRIBUTE_READONLY` |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/en/api/setfileattributesw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not change it. The string must end with `\0` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Flags** | Options switched on/off one bit at a time. Combine them with `\|` (OR), e.g. `GENERIC_READ \| GENERIC_WRITE` |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()`.

## Example

```c
/* make read-only */
SetFileAttributesW(L"C:\\data\\note.txt", FILE_ATTRIBUTE_READONLY);

/* clear it again */
SetFileAttributesW(L"C:\\data\\note.txt", FILE_ATTRIBUTE_NORMAL);
```

## Malicious usage

**Attacker view** — An API that changes a file's attributes is used to hide a file from sight by making it hidden/system (Hidden Files and Directories, T1564.001), and also to clear the read-only attribute of a file so it can be encrypted/deleted. Note — timestomping (T1070.006), which edits a file's timestamp to make it look old, is done not with this API but with APIs such as SetFileTime, although both share the same concealment goal and are often used together.

**Defender view** — Sysmon Event 2 (FileCreateTime, to catch timestomping) and new executable files appearing with the hidden attribute (Sysmon 11).

Defense — enable the Explorer setting to show hidden/system files and monitor Sysmon Event 2.
