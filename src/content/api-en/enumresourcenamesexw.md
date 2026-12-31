---
name: EnumResourceNamesExW
dll: kernel32.dll
header: libloaderapi.h
category: dll-loader
status: documented
min_windows: Windows Vista+
summary: >-
  Goes through the names under one resource type inside an EXE/DLL (for example all the icons) one by one. For each one it calls your callback function.
why_use: >-
  Used after `EnumResourceTypesExW` tells you the types, to look at what is under one type.
related: [EnumResourceTypesExW, LoadLibraryExW, GetModuleHandleW, FreeLibrary]
pitfalls:
  - "The `lpName` in the callback can be a name string or a numeric ID. Check with `IS_INTRESOURCE` first."
  - "A constant like `RT_ICON` for `lpType` must be passed as `MAKEINTRESOURCEW(RT_ICON)`."
keywords: [enum resource names, PE resource name, RT_ICON, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumResourceNamesExW(
  HMODULE          hModule,
  LPCWSTR          lpType,
  ENUMRESNAMEPROCW lpEnumFunc,
  LONG_PTR         lParam,
  DWORD            dwFlags,
  LANGID           LangId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hModule | <span class="sal sal-in">[in]</span> | HMODULE | Handle of the EXE/DLL to look at. `NULL` means your own program |
| lpType | <span class="sal sal-in">[in]</span> | LPCWSTR | The resource type to look at. A number like `MAKEINTRESOURCEW(RT_ICON)` or a name string |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | ENUMRESNAMEPROCW | The callback function called for each resource name |
| lParam | <span class="sal sal-in">[in]</span> | LONG_PTR | Your own data passed on to the callback |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `RESOURCE_ENUM_LN` = language-neutral, `RESOURCE_ENUM_MUI` = MUI resources |
| LangId | <span class="sal sal-in">[in]</span> | LANGID | ID of the language whose resources to look at. Usually 0 |

## Terms

| Term | Explanation |
|---|---|
| `HMODULE` | Handle of a loaded EXE/DLL. In practice it is the base address in memory |
| **Resource** | Data stored inside an EXE/DLL — icons, dialogs, strings, images. Not code |
| `RT_ICON` | Resource type numbers — icon is 3, dialog is 5, string table is 6, and so on |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0 — distinguish with `GetLastError()`.

## Example

```c
BOOL CALLBACK Cb(HMODULE h, LPCWSTR type, LPWSTR name, LONG_PTR l) {
    if (IS_INTRESOURCE(name))
        printf("icon id=%u\n", (UINT)(ULONG_PTR)name);
    else
        wprintf(L"icon name=%s\n", name);
    return TRUE;   /* keep going */
}
EnumResourceNamesExW(NULL, MAKEINTRESOURCEW(RT_ICON),
                     Cb, 0, RESOURCE_ENUM_LN, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). Enumerating resource names is also how malware that hides its payload in a resource finds its own data again (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process enumerating resources, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
