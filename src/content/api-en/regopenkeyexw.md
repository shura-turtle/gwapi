---
name: RegOpenKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Opens a registry key and gets a handle. The registry is the big database where Windows stores settings.
why_use: >-
  To read/write program settings, you first have to open the key. For example, checking startup programs in the Run key.
related: [RegQueryValueExW, RegCreateKeyExW, RegCloseKey]
pitfalls:
  - "If a 32-bit program wants to see the 64-bit registry, add KEY_WOW64_64KEY — without it, it gets redirected under WOW6432Node."
keywords: [registry, open key, reg]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegOpenKeyExW(
  HKEY    hKey,
  LPCWSTR lpSubKey,
  DWORD   ulOptions,
  REGSAM  samDesired,
  PHKEY   phkResult
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Starting key — `HKEY_LOCAL_MACHINE`, `HKEY_CURRENT_USER`, etc., or an already open handle |
| lpSubKey | <span class="sal sal-in">[in]</span> | Path below it — for example `L"Software\\Microsoft\\Windows\\CurrentVersion\\Run"` |
| ulOptions | <span class="sal sal-in">[in]</span> | Usually 0 |
| samDesired | <span class="sal sal-in">[in]</span> | What access you are requesting — `KEY_READ`, `KEY_WRITE`, `KEY_ALL_ACCESS` |
| phkResult | <span class="sal sal-out">[out]</span> | The opened handle is put in here |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regopenkeyexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than what you requested. Requesting only what you need makes success more likely |

## Return value

On success `ERROR_SUCCESS` (0). On failure it returns the error code directly — not GetLastError(). If the key does not exist, `ERROR_FILE_NOT_FOUND` (2).

## Example

```c
HKEY h;
LSTATUS s = RegOpenKeyExW(HKEY_CURRENT_USER,
    L"Software\\MyApp", 0, KEY_READ, &h);
if (s != ERROR_SUCCESS) { printf("fail: %ld\n", s); return 1; }
/* ... RegQueryValueExW ... */
RegCloseKey(h);
```


## Malicious usage

**Attacker view** — This is the preparation step in registry persistence and credential access chains. In concept, an attacker first opens the Run key / service key with this API, then goes on to write/read values (T1547.001). Attempts to steal credentials from the SAM/SECURITY hive (T1003.002 Security Account Manager) also include a registry-opening step.

**Defender view** — This API alone is also used a lot by normal programs, so it cannot be treated as suspicious by itself. Look at it together with Sysmon 12/13 (key create/value set) and processes opening the SAM hive. If the Security 4663 (Object Access) audit is enabled, it records openings of important keys.

Defense — keep the SAM/SECURITY hive readable only by SYSTEM, restrict admin accounts, and monitor registry changes with Sysmon.
