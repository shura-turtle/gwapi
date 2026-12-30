---
name: RegEnumValueW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Lists the values in a key, both name and data, one by one.
why_use: >-
  To check everything in a place like the Run key — the basics of persistence checking.
related: [RegEnumKeyExW, RegQueryValueExW]
pitfalls:
  - "Reset both buffer sizes (name and data) on every call."
keywords: [registry, enum, list values, run key]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegEnumValueW(
  HKEY    hKey,
  DWORD   dwIndex,
  LPWSTR  lpValueName,
  LPDWORD lpcchValueName,
  LPDWORD lpReserved,
  LPDWORD lpType,
  LPBYTE  lpData,
  LPDWORD lpcbData
);
```

## Parameters

| Parameter | Meaning |
|---|---|
| hKey | Open handle |
| dwIndex | Starting from 0 |
| lpValueName / lpcchValueName | Name buffer and its size |
| lpReserved | NULL |
| lpType | Returns the type |
| lpData / lpcbData | Data buffer and its size. If NULL, only the name is taken |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regenumvaluew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `LPWSTR` | Address of a buffer to put a Unicode string in. The API writes the string there — provide a large enough buffer in advance |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated/overflows |

## Return value

`ERROR_SUCCESS`, `ERROR_NO_MORE_ITEMS` when there are no more, `ERROR_MORE_DATA` if the buffer is too small.

## Example

```c
for (DWORD i = 0; ; i++) {
    wchar_t name[256]; DWORD nlen = 256, type;
    BYTE data[512]; DWORD dlen = sizeof(data);
    LSTATUS s = RegEnumValueW(h, i, name, &nlen, NULL, &type, data, &dlen);
    if (s == ERROR_NO_MORE_ITEMS) break;
    if (s == ERROR_SUCCESS) wprintf(L"%s (type %lu)\n", name, type);
}
```
