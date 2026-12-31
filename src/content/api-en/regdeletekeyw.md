---
name: RegDeleteKeyW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Deletes an entire registry key. It will not delete it if there are subkeys underneath.
why_use: >-
  To clear all settings. If there are subkeys, delete them one by one first (or use RegDeleteTreeW).
related: [RegDeleteValueW, RegOpenKeyExW]
pitfalls:
  - "Watch out for WOW64 redirection when a 32-bit program deletes in the 64-bit registry — you may need KEY_WOW64_64KEY (in RegDeleteKeyExW)."
keywords: [registry, delete key, delete]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegDeleteKeyW(
  HKEY    hKey,
  LPCWSTR lpSubKey
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle of the starting key |
| lpSubKey | <span class="sal sal-in">[in]</span> | Path of the subkey to delete |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regdeletekeyw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |

## Return value

`ERROR_SUCCESS`. It fails if subkeys remain. If the key does not exist, `ERROR_FILE_NOT_FOUND`.

## Example

```c
RegDeleteKeyW(HKEY_CURRENT_USER, L"Software\\MyApp");
```
