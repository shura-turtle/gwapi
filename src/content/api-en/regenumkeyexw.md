---
name: RegEnumKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Lists the subkeys under a key, one by one.
why_use: >-
  To walk through a key when you do not know what is in it. For example, listing programs from the uninstall list.
related: [RegEnumValueW, RegOpenKeyExW]
pitfalls:
  - "Start the index at 0 and keep increasing it until you get ERROR_NO_MORE_ITEMS (259)."
  - "If a new key is added/deleted in between, the list can get out of sync."
keywords: [registry, enum, list subkeys, list]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegEnumKeyExW(
  HKEY      hKey,
  DWORD     dwIndex,
  LPWSTR    lpName,
  LPDWORD   lpcchName,
  LPDWORD   lpReserved,
  LPWSTR    lpClass,
  LPDWORD   lpcchClass,
  PFILETIME lpftLastWriteTime
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Open handle |
| dwIndex | <span class="sal sal-in">[in]</span> | Which one — starting from 0 |
| lpName | <span class="sal sal-out">[out]</span> | Buffer to put the subkey name in |
| lpcchName | <span class="sal sal-inout">[in, out]</span> | Buffer size (in characters) in, name length out. Reset it on every call |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | NULL |
| lpClass / lpcchClass | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Usually NULL |
| lpftLastWriteTime | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Last write time. NULL if not needed |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regenumkeyexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `LPWSTR` | Address of a buffer to put a Unicode string in. The API writes the string there — provide a large enough buffer in advance |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated/overflows |

## Return value

`ERROR_SUCCESS`, or `ERROR_NO_MORE_ITEMS` when there are no more.

## Example

```c
for (DWORD i = 0; ; i++) {
    wchar_t name[256]; DWORD len = 256;
    LSTATUS s = RegEnumKeyExW(h, i, name, &len, NULL, NULL, NULL, NULL);
    if (s == ERROR_NO_MORE_ITEMS) break;
    if (s == ERROR_SUCCESS) wprintf(L"%s\n", name);
}
```
