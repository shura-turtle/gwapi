---
name: RegDeleteValueW
dll: advapi32.dll
header: winreg.h
category: registry
status: documented
min_windows: Windows XP+
summary: >-
  Deletes only one value inside a key. The key remains.
why_use: >-
  To delete just one setting. For example, removing a startup entry from the Run key.
related: [RegSetValueExW, RegDeleteKeyW]
pitfalls:
  - "If the value does not exist it returns ERROR_FILE_NOT_FOUND — ignore this error if you want to treat it as already deleted."
keywords: [registry, delete value, delete]
last_updated: "2026-12-30"
---

## Prototype

```c
LSTATUS RegDeleteValueW(
  HKEY    hKey,
  LPCWSTR lpValueName
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | Handle opened with KEY_WRITE |
| lpValueName | <span class="sal sal-in">[in]</span> | Name of the value to delete |

## Values

**[samDesired (KEY_*), hKey (HKEY_*), Value types, ulOptions / dwOptions, lpdwDisposition Values →](/gwapi/en/api/regdeletevaluew/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `HKEY` | Handle of a registry key (like a folder). Close it with RegCloseKey (not CloseHandle) |

## Return value

`ERROR_SUCCESS` or an error code.

## Example

```c
RegDeleteValueW(h, L"MyApp");
```


## Malicious usage

**Attacker view** — Related to Defense Evasion / Indicator Removal (T1070). In concept, an attacker deletes their Run key persistence value with this API after the job is done to erase evidence, or deletes security settings (for example firewall/antivirus values) to weaken defenses (T1562.001 Impair Defenses).

**Defender view** — Look in Sysmon Event ID 12 (Registry Delete) for values deleted under the Run key / security-related keys. Deletions can also appear in the Security 4657 audit.

Defense — protect important registry paths with tamper protection, alert on deletions, and restrict admin accounts.
