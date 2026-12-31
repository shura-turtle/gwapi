---
name: GetDiskFreeSpaceExW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Reads a drive's free space and total size, in bytes.
why_use: >-
  Checking there is room before a download/install, and warning when a disk is nearly full.
related: [GetVolumeInformationW, GetLogicalDriveStringsW, CreateFileW]
pitfalls:
  - "With quotas, free space for the user can differ from the whole drive — the first value is the user's."
  - "Values are 64-bit — taking them as 32-bit overflows."
keywords: [disk space, free space, GetDiskFreeSpaceExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetDiskFreeSpaceExW(
  LPCWSTR         lpDirectoryName,
  PULARGE_INTEGER lpFreeBytesAvailableToCaller,
  PULARGE_INTEGER lpTotalNumberOfBytes,
  PULARGE_INTEGER lpTotalNumberOfFreeBytes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpDirectoryName | <span class="sal sal-in">[in]</span> | LPCWSTR | Drive/folder path; `NULL` means the current drive |
| lpFreeBytesAvailableToCaller | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | Free bytes available to the caller |
| lpTotalNumberOfBytes | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | Total bytes |
| lpTotalNumberOfFreeBytes | <span class="sal sal-out">[out]</span> | PULARGE_INTEGER | Total free bytes on the drive |

## Values

**[Value types Values →](/gwapi/en/api/getdiskfreespaceexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `PULARGE_INTEGER` | Address of a 64-bit unsigned struct — read it via QuadPart |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
ULARGE_INTEGER freeBytes, total;
if (GetDiskFreeSpaceExW(L"C:\\", &freeBytes, &total, NULL))
    printf("free GB: %llu\n", freeBytes.QuadPart / (1024 * 1024 * 1024));
```

## Malicious usage

**Attacker view** — A small disk is used as an anti-VM sandbox guess; ransomware also sizes up how much data it can encrypt.

**Defender view** — Defense — judge this together with other signals, not alone.
