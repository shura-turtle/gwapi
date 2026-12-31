---
name: RegQueryValueExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Reads one value from a registry key — a string (REG_SZ), a number (REG_DWORD), binary data, etc.
why_use: >-
  The main API for reading settings. For example, reading a program version or install path.
related: [RegOpenKeyExW, RegSetValueExW]
pitfalls:
  - "Ask for the buffer size first — call once with lpData NULL to get the required size, then provide a buffer and call again."
  - "When reading REG_SZ, it is not guaranteed whether a null terminator is included — add a terminator yourself."
keywords: [registry, read value, query, setting]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegQueryValueExW(
  HKEY    hKey,
  LPCWSTR lpValueName,
  LPDWORD lpReserved,
  LPDWORD lpType,
  LPBYTE  lpData,
  LPDWORD lpcbData
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle of the open key |
| lpValueName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | Value name. NULL/"" means the default value |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | Just pass NULL |
| lpType | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Returns the type — `REG_SZ`, `REG_DWORD`, `REG_BINARY` |
| lpData | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Buffer to put the data in. If NULL, only the size is asked for |
| lpcbData | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | Buffer size in, the size actually needed/written out |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regqueryvalueexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | Address of a DWORD variable — so the API can write the resulting number there |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |
| **Buffer** | A memory area for temporarily holding data. Its size must be set in advance; if it is too small, data is truncated/overflows |

## Return value

`ERROR_SUCCESS`; if the buffer is too small, `ERROR_MORE_DATA` (234) and it reports the required size. If the value does not exist, `ERROR_FILE_NOT_FOUND`.

## Example

```c
DWORD type, size = 0;
RegQueryValueExW(h, L"InstallPath", NULL, &type, NULL, &size);
wchar_t *buf = malloc(size);
RegQueryValueExW(h, L"InstallPath", NULL, &type, (LPBYTE)buf, &size);
```


## Malicious usage

**Attacker view** — Used for finding information in the registry (Discovery) and looking for credentials. In concept, an attacker reads passwords stored in the registry (T1552.002 Credentials in Registry — for example an autologon password or a VNC password) with this API, and also looks up machine information (installed software, whether security tools are present — T1518). Malware also often hides its configuration in the registry and reads it back.

**Defender view** — There is almost no direct logging. Sysmon does not record registry reads; they are only visible with EDR API telemetry. Important keys such as Autologon/SAM can be monitored with the Security 4663 audit.

Defense — never store passwords in plaintext in the registry, keep autologon off, and store credentials in Windows Credential Manager / a vault.
