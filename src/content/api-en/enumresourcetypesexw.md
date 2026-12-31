---
name: EnumResourceTypesExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows Vista+
summary: >-
  Goes through the resource types inside an EXE/DLL (icon, dialog, string, and so on) one by one. For each one it calls your callback function.
why_use: >-
  Used to check what resources a PE file contains — seen in resource editors, unpackers, and malware analysis tools.
related: [EnumResourceNamesExW, LoadLibraryExW, GetModuleHandleW, FreeLibrary]
pitfalls:
  - "The `lpType` in the callback can be a name string or a numeric ID. Check with `IS_INTRESOURCE` first; printing it as a string without checking crashes."
  - "Passing `NULL` for `hModule` looks at your own program's resources."
keywords: [enum resource types, PE resource list, RT_ICON, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumResourceTypesExW(
  HMODULE          hModule,
  ENUMRESTYPEPROCW lpEnumFunc,
  LONG_PTR         lParam,
  DWORD            dwFlags,
  LANGID           LangId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | Handle of the EXE/DLL to look at. `NULL` means your own program |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | ENUMRESTYPEPROCW | The callback function called for each resource type |
| lParam | <span class="sal sal-in">[in]</span> | LONG_PTR | Your own data passed on to the callback |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `RESOURCE_ENUM_LN` = language-neutral, `RESOURCE_ENUM_MUI` = MUI resources |
| LangId | <span class="sal sal-in">[in]</span> | LANGID | ID of the language whose resources to look at. Usually 0 |

## Terms

| Term | Explanation |
|---|---|
| `HMODULE` | Handle of a loaded EXE/DLL. In practice it is the base address in memory |
| **Resource** | Data stored inside an EXE/DLL — icons, dialogs, strings, images. Not code |
| `LANGID` | A numeric ID for a language. For example English (US) is 0x0409 |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0 — distinguish with `GetLastError()`.

## Example

```c
BOOL CALLBACK Cb(HMODULE h, LPWSTR type, LONG_PTR l) {
    if (IS_INTRESOURCE(type))
        printf("type id=%u\n", (UINT)(ULONG_PTR)type);
    else
        wprintf(L"type name=%s\n", type);
    return TRUE;   /* keep going */
}
EnumResourceTypesExW(NULL, Cb, 0, RESOURCE_ENUM_LN, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). Enumerating resources is also how malware that hides its payload in a resource finds its own data again (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process enumerating resources, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
