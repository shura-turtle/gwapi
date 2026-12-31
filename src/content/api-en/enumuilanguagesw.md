---
name: EnumUILanguagesW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Goes through the languages available for the Windows UI (MUI language packs) one by one. For each one it calls your callback function.
why_use: >-
  Used to show the UI languages present on the machine in an app's language settings.
related: [EnumSystemLocalesEx, EnumSystemCodePagesW, EnumCalendarInfoExW]
pitfalls:
  - "With `MUI_LANGUAGE_ID` the callback receives hex text like `\"0409\"`; with `MUI_LANGUAGE_NAME` it receives a name like `\"en-US\"`. The format depends on the flag."
  - "If the callback returns `TRUE` it keeps going; if it returns `FALSE` it stops."
keywords: [enum ui languages, MUI language list, language pack, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumUILanguagesW(
  UILANGUAGE_ENUMPROCW lpUILanguageEnumProc,
  DWORD                dwFlags,
  LONG_PTR             lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpUILanguageEnumProc | <span class="sal sal-in">[in]</span> | UILANGUAGE_ENUMPROCW | The callback function called for each language |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `MUI_LANGUAGE_ID` = hex ID text, `MUI_LANGUAGE_NAME` = a name like `en-US` |
| lParam | <span class="sal sal-in">[in]</span> | LONG_PTR | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| **MUI** | Multilingual User Interface — the system that shows Windows UI text in different languages |
| **Locale name** | A language + country code like `en-US` or `my-MM`. Modern Windows uses this more than numeric IDs |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0.

## Example

```c
BOOL CALLBACK Cb(LPWSTR lang, LONG_PTR l) {
    wprintf(L"UI language %s\n", lang);
    return TRUE;   /* keep going */
}
EnumUILanguagesW(Cb, MUI_LANGUAGE_NAME, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). The UI language list is also used to fingerprint the owner's country/region for targeting (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process calling many system-info enumeration APIs in a row, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
