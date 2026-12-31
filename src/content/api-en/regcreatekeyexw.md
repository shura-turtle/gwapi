---
name: RegCreateKeyExW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Creates a new registry key. If it already exists, it opens it — creating and opening in one call.
why_use: >-
  If you are not sure whether the key for storing a setting exists, use this — it opens it if present and creates it if not.
related: [RegOpenKeyExW, RegSetValueExW]
pitfalls:
  - "Checking dwDisposition tells you whether it was newly created (REG_CREATED_NEW_KEY) or already existed (REG_OPENED_EXISTING_KEY)."
keywords: [registry, create key, create]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegCreateKeyExW(
  HKEY                        hKey,
  LPCWSTR                     lpSubKey,
  DWORD                       Reserved,
  LPWSTR                      lpClass,
  DWORD                       dwOptions,
  REGSAM                      samDesired,
  const LPSECURITY_ATTRIBUTES lpSecurityAttributes,
  PHKEY                       phkResult,
  LPDWORD                     lpdwDisposition
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Starting key |
| lpSubKey | <span class="sal sal-in">[in]</span> | Path to create |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | Just give 0 |
| lpClass | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | Normally NULL |
| dwOptions | <span class="sal sal-in">[in]</span> | Normally `REG_OPTION_NON_VOLATILE` (remains after restart) |
| samDesired | <span class="sal sal-in">[in]</span> | Access such as `KEY_WRITE` |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> | Normally NULL |
| phkResult | <span class="sal sal-out">[out]</span> | The handle is put back here |
| lpdwDisposition | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Reports whether it is new or already existed. NULL if not needed |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regcreatekeyexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the result number there |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, it does not change it. The string must end with `\0` |
| `LPWSTR` | The address of a buffer to put a Unicode string into. The API writes the string here — give a large enough buffer in advance |
| `LPSECURITY_ATTRIBUTES` | The address of a struct collecting security settings and whether the handle is passed to a child process. Normally just giving `NULL` is fine |
| `HKEY` | A handle to a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |

## Return value

`ERROR_SUCCESS` or an error code directly.

## Example

```c
HKEY h; DWORD disp;
RegCreateKeyExW(HKEY_CURRENT_USER, L"Software\\MyApp", 0, NULL,
    REG_OPTION_NON_VOLATILE, KEY_WRITE, NULL, &h, &disp);
```


## Malicious usage

**Attacker view** — Used to create a new key in the Registry Persistence (T1547.001) chain. In concept, if a Run key does not exist yet, an attacker first creates it with this API and then writes the value; there is also creating a new service key to get service persistence (T1543.003). It is also used to create a new CLSID key for COM hijacking (T1546.015).

**Defender view** — Look in Sysmon Event ID 12 (Registry Create/Delete) for a new key appearing under the Run, Services, and CLSID paths. It can also be caught with Security 4657/4663 auditing.

Defense — tighten permissions on important registry paths, monitor Sysmon 12/13 in the SIEM, and compare against a baseline.
