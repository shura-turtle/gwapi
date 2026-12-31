---
name: EnumCalendarInfoExW
dll: kernel32.dll
header: winnls.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Goes through the calendar information available for a locale (calendar names, date formats) one by one. For each one it calls your callback function.
why_use: >-
  Used to offer a calendar choice in an app, or to list a locale's date formats.
related: [EnumSystemLocalesEx, EnumUILanguagesW, GetLocalTime]
pitfalls:
  - "Passing `ENUM_ALL_CALENDARS` for `Calendar` returns info for every calendar. Specify one, such as `CAL_GREGORIAN`, if you only want that one."
  - "Passing `NULL` for `lpLocaleName` uses the current user's locale."
keywords: [enum calendar info, calendar list, CAL_GREGORIAN, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumCalendarInfoExW(
  CALINFO_ENUMPROCEXW pCalInfoEnumProcEx,
  LPCWSTR             lpLocaleName,
  CALID               Calendar,
  CALTYPE             CalType,
  LPARAM              lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| pCalInfoEnumProcEx | <span class="sal sal-in">[in]</span> | CALINFO_ENUMPROCEXW | The callback function called for each piece of information |
| lpLocaleName | <span class="sal sal-in">[in]</span> | LPCWSTR | Locale name (like `en-US`). `NULL` means the current user's locale |
| Calendar | <span class="sal sal-in">[in]</span> | CALID | Calendar ID. `CAL_GREGORIAN`, `ENUM_ALL_CALENDARS`, and so on |
| CalType | <span class="sal sal-in">[in]</span> | CALTYPE | What information you want — `CAL_SCALNAME` = calendar name, `CAL_SLONGDATE` = long date format |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| **Locale** | A language + country pair (`en-US`, `my-MM`). It decides date/number formats |
| `CALID` | A numeric ID for a calendar. Gregorian is 1 |
| `LPARAM` | Your own data number/address passed on to the callback. You decide what it means |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

Non-zero on success, 0 on failure. Even if the callback returns `FALSE` and stops it, it tends to return 0.

## Example

```c
BOOL CALLBACK Cb(LPWSTR info, CALID cal, LPWSTR reserved, LPARAM l) {
    wprintf(L"calendar %u: %s\n", cal, info);
    return TRUE;   /* keep going */
}
EnumCalendarInfoExW(Cb, L"en-US", ENUM_ALL_CALENDARS,
                    CAL_SCALNAME, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). Calendar/locale information is also used to fingerprint the machine's region (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process calling many system-info enumeration APIs in a row, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
