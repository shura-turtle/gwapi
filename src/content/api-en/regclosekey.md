---
name: RegCloseKey
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Closes an open registry key handle.
why_use: >-
  Close it when done so handles do not leak. Predefined keys such as HKEY_LOCAL_MACHINE do not need closing (closing them is harmless).
related: [RegOpenKeyExW, RegCreateKeyExW]
pitfalls:
  - "Using an already-closed handle again gives an error."
keywords: [registry, close]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegCloseKey(
  HKEY hKey
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle of the registry key to close — obtained from RegOpenKeyExW / RegCreateKeyExW |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value — main LSTATUS error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_SUCCESS` | `0x0 (0)` | Success |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | The handle is not valid |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Not permitted |
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | Key not found |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer not enough |
| `ERROR_NO_MORE_ITEMS` | `0x103 (259)` | No more items |

## Terms

| Term | Explanation |
|---|---|
| `HKEY` | A handle to a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |
| **Registry key** | A folder-like thing inside the registry (Windows' settings store). Inside it are values (name=value) |

## Return value

`ERROR_SUCCESS` or an error code.

## Example

```c
RegCloseKey(h);
h = NULL;
```
