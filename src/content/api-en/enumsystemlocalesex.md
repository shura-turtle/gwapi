---
name: EnumSystemLocalesEx
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Goes through the locales Windows supports (language + country pairs like `en-US` and `my-MM`) one by one. For each one it calls your callback function.
why_use: >-
  Used to build a locale picker list in an app, or to test date/number formats.
related: [EnumUILanguagesW, EnumCalendarInfoExW, EnumSystemCodePagesW]
pitfalls:
  - "`lpReserved` must be `NULL`. Any other value fails."
  - "`LOCALE_ALL` gives a very long list. A narrower flag such as `LOCALE_WINDOWS` is usually better."
keywords: [enum locales, locale list, en-US my-MM, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumSystemLocalesEx(
  LOCALE_ENUMPROCEX lpLocaleEnumProcEx,
  DWORD             dwFlags,
  LPARAM            lParam,
  LPVOID            lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpLocaleEnumProcEx | <span class="sal sal-in">[in]</span> | LOCALE_ENUMPROCEX | The callback function called for each locale |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `LOCALE_ALL` = everything, `LOCALE_WINDOWS` = Windows locales, `LOCALE_SUPPLEMENTAL` = supplemental locales |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |
| lpReserved | <span class="sal sal-in">[in]</span> | LPVOID | Reserved for the future. Must be `NULL` |

## Terms

| Term | Explanation |
|---|---|
| **Locale** | A language + country pair. It decides date, number, and currency formats. For example `my-MM` is Myanmar (Myanmar) |
| `LPARAM` | Your own data number/address passed on to the callback. You decide what it means |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0.

## Example

```c
BOOL CALLBACK Cb(LPWSTR locale, DWORD flags, LPARAM l) {
    wprintf(L"%s\n", locale);
    return TRUE;   /* keep going */
}
EnumSystemLocalesEx(Cb, LOCALE_WINDOWS, 0, NULL);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). The locale list is also used to fingerprint the owner's country/region for targeting and sandbox checks (MITRE ATT&CK T1055 / T1082 / T1614).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process calling many system-info enumeration APIs in a row, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
