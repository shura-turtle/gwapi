---
name: EnumWindowStationsW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the names of all window stations in the current session one by one.
why_use: >-
  Used to tell the interactive station (`WinSta0`) apart from service stations, or to check the session setup.
related: [EnumDesktopsW, OpenWindowStationW, CreateWindowStationW, GetProcessWindowStation]
pitfalls:
  - "You only get names, not handles. To open one, call `OpenWindowStationW` afterwards."
  - "Only stations your process may access appear. Do not expect to see all of them."
keywords: [enum window stations, window station list, WinSta0, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumWindowStationsW(
  WINSTAENUMPROCW lpEnumFunc,
  LPARAM          lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WINSTAENUMPROCW | The callback called for each station name |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| **Window station** | A room holding desktops, the clipboard, and atom tables. The user's is `WinSta0`; services have their own |
| **Session** | The private space of one logon. One session can hold many window stations |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success; 0 on failure, or if the callback returns `FALSE` and stops it.

## Example

```c
BOOL CALLBACK Cb(LPWSTR name, LPARAM l) {
    wprintf(L"%s\n", name);   /* WinSta0, Service-0x... */
    return TRUE;              /* keep going */
}
EnumWindowStationsW(Cb, 0);
```

## Malicious usage

**Attacker view** — The station list is discovery: checking whether the code runs in an interactive session or as a service (MITRE T1010 / T1082). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. A process with no GUI need enumerating stations, or a callback pointing into executable private memory, is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
