---
name: RegSetValueExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Writes/changes a registry value. If it does not exist, it is created new.
why_use: >-
  To save settings. For example, adding a startup entry to the Run key — also one of the places malware uses most for persistence.
related: [RegCreateKeyExW, RegQueryValueExW, RegDeleteValueW]
pitfalls:
  - "When writing REG_SZ, count the null terminator in the size — (wcslen+1)*sizeof(wchar_t)."
  - "Writing under HKLM requires admin. HKCU is free for your own user."
keywords: [registry, write value, set, persistence, run key]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegSetValueExW(
  HKEY       hKey,
  LPCWSTR    lpValueName,
  DWORD      Reserved,
  DWORD      dwType,
  const BYTE *lpData,
  DWORD      cbData
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle opened with KEY_WRITE |
| lpValueName | <span class="sal sal-in">[in]</span> | Value name |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | 0 |
| dwType | <span class="sal sal-in">[in]</span> | `REG_SZ` string, `REG_DWORD` number, `REG_EXPAND_SZ` expandable string like %PATH%, `REG_BINARY` |
| lpData | <span class="sal sal-in">[in]</span> | Data to write |
| cbData | <span class="sal sal-in">[in]</span> | Data size (bytes) |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regsetvalueexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |

## Return value

`ERROR_SUCCESS` or an error code.

## Example

```c
const wchar_t *path = L"C:\\MyApp\\app.exe";
RegSetValueExW(h, L"MyApp", 0, REG_SZ,
    (const BYTE*)path, (wcslen(path) + 1) * sizeof(wchar_t));

DWORD v = 1;
RegSetValueExW(h, L"Enabled", 0, REG_DWORD, (BYTE*)&v, sizeof(v));
```


## Malicious usage

**Attacker view** — This is the main API for Registry Run Key Persistence (T1547.001 Registry Run Keys / Startup Folder). In concept, if an attacker writes their malware path under the `Run` / `RunOnce` key with this API, the malware runs again every time the user logs on. Other registry persistence, such as changing a service binPath (T1543.003) or adding an Image File Execution Options debugger (T1546.012), also uses this same API.

**Defender view** — In Sysmon Event ID 13 (Registry Value Set), watch for changes to the Run/RunOnce/Winlogon/Services keys. If the Security 4657 (Registry Value Modified) audit is enabled, it also records them.

Defense — check startup locations regularly with a tool like Autoruns, alert on Run key changes, and do not give normal users write access under HKLM.
