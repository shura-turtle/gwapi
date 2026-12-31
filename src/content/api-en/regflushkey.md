---
name: RegFlushKey
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Forces registry changes to be written to disk immediately.
why_use: >-
  Normally not needed — Windows writes them later on its own. Only use it for important settings you do not want to lose if power is cut.
related: [RegSetValueExW, RegCloseKey]
pitfalls:
  - "It is slow — it forces disk I/O, so do not call it often."
keywords: [registry, flush, write to disk]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegFlushKey(
  HKEY hKey
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle of the key to flush |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value — main LSTATUS error codes

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_SUCCESS` | `0x0 (0)` | Succeeded |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | Invalid handle |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Not permitted |
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | Key not found |
| `ERROR_MORE_DATA` | `0xEA (234)` | Buffer too small |
| `ERROR_NO_MORE_ITEMS` | `0x103 (259)` | No more items |

## Terms

| Term | Explanation |
|---|---|
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |

## Return value

`ERROR_SUCCESS` or an error code.

## Example

```c
RegSetValueExW(h, L"Critical", 0, REG_DWORD, (BYTE*)&v, sizeof(v));
RegFlushKey(h);   /* make sure it really reaches disk */
```
