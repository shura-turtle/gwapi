---
name: EnumDisplayMonitors
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the attached monitors one by one. For each monitor you get its handle and its rectangle.
why_use: >-
  Used to learn how many monitors are attached and where each one sits and how big it is. The basis of multi-monitor apps.
related: [EnumWindows, GetWindowRect, GetDC, ReleaseDC]
pitfalls:
  - "Monitors left of or above the primary can have negative coordinates."
  - "Do not delete the `HDC` given to the callback yourself. If you passed `NULL` for `hdc`, the callback gets `NULL` too."
keywords: [enum display monitors, monitor list, multi monitor, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDisplayMonitors(
  HDC             hdc,
  LPCRECT         lprcClip,
  MONITORENUMPROC lpfnEnum,
  LPARAM          dwData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Device context. `NULL` looks at the whole virtual screen |
| lprcClip | <span class="sal sal-in">[in]</span> | LPCRECT | Only monitors intersecting this rect, if given. `NULL` means all of them |
| lpfnEnum | <span class="sal sal-in">[in]</span> | MONITORENUMPROC | The callback called for each monitor |
| dwData | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HMONITOR` | Handle of a monitor. Ask again with this handle when you need details |
| **Virtual screen** | The imaginary big screen made of all monitors combined. Coordinates live on it |
| `RECT` | A rectangular area — left, top, right, and bottom coordinates |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success; 0 on failure, or if the callback returns `FALSE` and stops it.

## Example

```c
BOOL CALLBACK Cb(HMONITOR mon, HDC hdc, LPRECT rc, LPARAM l) {
    printf("%p  %ld,%ld - %ld,%ld\n", mon,
           rc->left, rc->top, rc->right, rc->bottom);
    return TRUE;   /* keep going */
}
EnumDisplayMonitors(NULL, NULL, Cb, 0);
```

## Malicious usage

**Attacker view** — Monitor count and size can fingerprint a machine and check for a sandbox — one small monitor suggests a test box (MITRE T1082) — and help pick a screen-capture target (T1113). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. A process with no need for display information calling it — above all with a callback pointing into executable private memory — is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
