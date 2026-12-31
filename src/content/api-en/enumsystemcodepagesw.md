---
name: EnumSystemCodePagesW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the code pages on the machine (character encoding numbers) one by one. For each one it calls your callback function.
why_use: >-
  Used when you want the list of supported encodings, for example to offer a choice in a settings UI.
related: [EnumUILanguagesW, EnumSystemLocalesEx, GetConsoleCP, SetConsoleOutputCP]
pitfalls:
  - "The callback receives text like `\"1252\"`, not a number. Convert it yourself if you need the number."
  - "`CP_INSTALLED` means installed on this machine, `CP_SUPPORTED` means everything Windows supports. They are not the same."
keywords: [enum code pages, encoding list, CP_INSTALLED, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumSystemCodePagesW(
  CODEPAGE_ENUMPROCW lpCodePageEnumProc,
  DWORD              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpCodePageEnumProc | <span class="sal sal-in">[in]</span> | CODEPAGE_ENUMPROCW | The callback function called for each code page |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CP_INSTALLED` = installed ones, `CP_SUPPORTED` = everything supported |

## Terms

| Term | Explanation |
|---|---|
| **Code page** | A table that represents characters as numbers. For example 1252 is Western European, 932 is Japanese, 65001 is UTF-8 |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0.

## Example

```c
BOOL CALLBACK Cb(LPWSTR cp) {
    wprintf(L"code page %s\n", cp);
    return TRUE;   /* keep going */
}
EnumSystemCodePagesW(Cb, CP_INSTALLED);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). The code page list is also used to fingerprint the machine's region/language (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process calling many system-info enumeration APIs in a row, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
