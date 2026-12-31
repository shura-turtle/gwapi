---
name: EnumDesktopsW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the names of all desktops in a window station one by one. For each desktop it calls your callback.
why_use: >-
  Used when you want to know which desktops exist in your session, or to tell desktops like `Default` and `Winlogon` apart.
related: [EnumWindowStationsW, EnumDesktopWindows, OpenDesktopW, CreateDesktopW, GetProcessWindowStation]
pitfalls:
  - "You only get names, not handles. To open one, call `OpenDesktopW` afterwards."
  - "If the callback returns `FALSE`, the enumeration stops."
keywords: [enum desktops, desktop list, window station, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDesktopsW(
  HWINSTA          hwinsta,
  DESKTOPENUMPROCW lpEnumFunc,
  LPARAM           lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hwinsta | <span class="sal sal-in">[in]</span> | HWINSTA | Handle of the window station to look at. Normally from `GetProcessWindowStation()` |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | DESKTOPENUMPROCW | The callback called for each desktop name |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HWINSTA` | Handle of a window station. Think of it as a room holding desktops, the clipboard, and atom tables |
| **Desktop** | A screen layer where windows live. Normal use is `Default`; the logon screen is `Winlogon` |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success; 0 on failure, or if the callback returns `FALSE` and stops it.

## Example

```c
BOOL CALLBACK Cb(LPWSTR name, LPARAM l) {
    wprintf(L"%s\n", name);   /* Default, Winlogon, ... */
    return TRUE;              /* keep going */
}
EnumDesktopsW(GetProcessWindowStation(), Cb, 0);
```

## Malicious usage

**Attacker view** — Listing desktops is discovery: checking which session/desktop the code is in and whether a sensitive desktop such as the logon one exists (MITRE T1010 / T1082). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event for this API; it shows up in EDR API monitoring. A process with no GUI need enumerating desktops, or a callback address pointing into executable private memory instead of a loaded module, is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
