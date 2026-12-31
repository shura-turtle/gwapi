---
name: GetVolumeInformationW
dll: kernel32.dll
header: fileapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Reads a drive/volume's name, serial number, file system (NTFS/FAT32), and capability flags.
why_use: >-
  Checking whether a drive is USB or NTFS, or using the volume serial for licensing/fingerprinting.
related: [GetDiskFreeSpaceExW, GetLogicalDriveStringsW, FindFirstFileW]
pitfalls:
  - "It fails if the drive is not ready (no CD inserted) — handle the error."
  - "Buffers may be `NULL` to ask for only what you need."
keywords: [volume, serial, NTFS, file system, GetVolumeInformationA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetVolumeInformationW(
  LPCWSTR lpRootPathName,
  LPWSTR  lpVolumeNameBuffer,
  DWORD   nVolumeNameSize,
  LPDWORD lpVolumeSerialNumber,
  LPDWORD lpMaximumComponentLength,
  LPDWORD lpFileSystemFlags,
  LPWSTR  lpFileSystemNameBuffer,
  DWORD   nFileSystemNameSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpRootPathName | <span class="sal sal-in">[in]</span> | LPCWSTR | Drive root (for example `C:\`); `NULL` means the current drive |
| lpVolumeNameBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer for the volume name; `NULL` if not needed |
| nVolumeNameSize | <span class="sal sal-in">[in]</span> | DWORD | That buffer's size, in characters |
| lpVolumeSerialNumber | <span class="sal sal-out">[out]</span> | LPDWORD | Receives the volume serial number |
| lpMaximumComponentLength | <span class="sal sal-out">[out]</span> | LPDWORD | Receives the maximum file-name component length |
| lpFileSystemFlags | <span class="sal sal-out">[out]</span> | LPDWORD | Receives file-system capability flags |
| lpFileSystemNameBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer for the file-system name such as `NTFS` |
| nFileSystemNameSize | <span class="sal sal-in">[in]</span> | DWORD | That buffer's size, in characters |

## Values

**[lpFileSystemFlags Values →](/gwapi/en/api/getvolumeinformationw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `LPWSTR` | Address of a writable Unicode buffer; the API writes into it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295), common for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD — the API stores the answer there |

## Return value

`TRUE` on success, `FALSE` + `GetLastError()` on failure.

## Example

```c
WCHAR fs[MAX_PATH + 1]; DWORD serial;
if (GetVolumeInformationW(L"C:\\", NULL, 0, &serial, NULL, NULL, fs, MAX_PATH + 1))
    wprintf(L"%s serial %08lX\n", fs, serial);
```

## Malicious usage

**Attacker view** — The volume serial is used as a machine fingerprint for sandbox checks and licensing; ransomware also collects drive details to choose what to encrypt.

**Defender view** — Defense — judge drive enumeration together with other signals, not on its own.
