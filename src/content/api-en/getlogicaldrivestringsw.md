---
name: GetLogicalDriveStringsW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Returns all drives on the machine as a list such as `C:\`, `D:\`.
why_use: >-
  Showing a drive picker, or finding drives to back up.
related: [GetVolumeInformationW, GetDiskFreeSpaceExW, FindFirstFileW]
pitfalls:
  - "The list is `\0`-separated and ends with a double `\0` — do not read it as one normal string."
  - "If the buffer is too small, it returns the required size."
keywords: [drives, drive list, GetLogicalDriveStringsA]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetLogicalDriveStringsW(
  DWORD  nBufferLength,
  LPWSTR lpBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nBufferLength | <span class="sal sal-in">[in]</span> | DWORD | Size of lpBuffer, in characters |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the drive list |

## Values

**[Buffer format Values →](/gwapi/en/api/getlogicaldrivestringsw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |

## Return value

On success, the list length including the final `\0`. If the buffer is too small, the required size. `0` on failure.

## Example

```c
WCHAR drives[MAX_PATH];
DWORD n = GetLogicalDriveStringsW(MAX_PATH, drives);
for (WCHAR *p = drives; *p; p += wcslen(p) + 1) wprintf(L"%s\n", p);
```

## Malicious usage

**Attacker view** — Ransomware lists every drive to encrypt, including USB/network drives (T1486).

**Defender view** — A process walking all drives modifying files.

Defense — limit network-drive access and keep backups separate from reachable drives.
