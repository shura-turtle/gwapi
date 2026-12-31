---
name: FindFirstFileExW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  The advanced start of a folder search by pattern — search type and flags are selectable.
why_use: >-
  Fast searches in huge folders (FindExInfoBasic + large fetch), or searching for directories only.
related: [FindFirstFileW, FindNextFileW, GetFileAttributesExW]
pitfalls:
  - "Close the returned handle with FindClose — not CloseHandle."
  - "FindExInfoBasic returns no short (8.3) name — that is why it is faster."
keywords: [find file, search, enumerate, FindFirstFileExA]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE FindFirstFileExW(
  LPCWSTR            lpFileName,
  FINDEX_INFO_LEVELS fInfoLevelId,
  LPVOID             lpFindFileData,
  FINDEX_SEARCH_OPS  fSearchOp,
  LPVOID             lpSearchFilter,
  DWORD              dwAdditionalFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Search pattern (for example `C:\data\*.txt`) |
| fInfoLevelId | <span class="sal sal-in">[in]</span> | FINDEX_INFO_LEVELS | Kind of information returned |
| lpFindFileData | <span class="sal sal-out">[out]</span> | LPVOID | First match's data (`WIN32_FIND_DATAW`) |
| fSearchOp | <span class="sal sal-in">[in]</span> | FINDEX_SEARCH_OPS | Search type — name match, directories only, and so on |
| lpSearchFilter | <span class="sal sal-reserved">[reserved]</span> | LPVOID | Must be `NULL` |
| dwAdditionalFlags | <span class="sal sal-in">[in]</span> | DWORD | `FIND_FIRST_EX_*` flags |

## Values

**[fInfoLevelId, fSearchOp, dwAdditionalFlags Values →](/gwapi/en/api/findfirstfileexw/values/)**

## Terms

### Handle details

The returned handle is a search handle from this API itself. Use it with FindNextFileW and close it with FindClose (not CloseHandle). Types cannot be mixed.

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `FINDEX_INFO_LEVELS` | Enum choosing the kind of data a search returns |
| `LPVOID` | Address of unspecified type — points at the struct/data you pass |
| `FINDEX_SEARCH_OPS` | Enum choosing the search type — name match, directories only, and so on |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |

## Return value

A search handle on success (for FindNextFileW / FindClose); `INVALID_HANDLE_VALUE` + `GetLastError()` on failure.

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileExW(L"C:\\data\\*.txt", FindExInfoBasic, &fd,
                            FindExSearchNameMatch, NULL, FIND_FIRST_EX_LARGE_FETCH);
if (h != INVALID_HANDLE_VALUE) { /* fd သုံး၊ ပြီးရင် FindClose(h) */ }
```

## Malicious usage

**Attacker view** — Malware enumerates folders to collect data or pick files to encrypt (T1083 / T1486).

**Defender view** — A process rapidly walking many user folders.

Defense — monitor mass file enumeration in the EDR and keep backups offline.
