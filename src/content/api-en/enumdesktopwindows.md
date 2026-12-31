---
name: EnumDesktopWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through all top-level windows on one desktop one by one. Like `EnumWindows`, but you can choose the desktop.
why_use: >-
  Used when you want windows on a desktop you are not on, or a window list split by desktop.
related: [EnumWindows, EnumDesktopsW, OpenDesktopW, GetWindowTextW, GetDesktopWindow]
pitfalls:
  - "Passing `NULL` for `hDesktop` uses the current desktop — the same as `EnumWindows`."
  - "Hidden windows are included too. You usually have to check again with `IsWindowVisible`."
keywords: [enum desktop windows, desktop window list, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDesktopWindows(
  HDESK       hDesktop,
  WNDENUMPROC lpfn,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDesktop | <span class="sal sal-in">[in]</span> | HDESK | Handle of the desktop to look at. `NULL` means the current desktop |
| lpfn | <span class="sal sal-in">[in]</span> | WNDENUMPROC | The callback called for each window |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HDESK` | Handle of a desktop, usually from `OpenDesktopW` |
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| **Top-level window** | A window sitting directly on the desktop, not inside another window |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success; 0 on failure, or if the callback returns `FALSE` and stops it.

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR title[256];
    if (GetWindowTextW(hwnd, title, 256) > 0)
        wprintf(L"%p  %s\n", hwnd, title);
    return TRUE;   /* keep going */
}
EnumDesktopWindows(NULL, Cb, 0);   /* current desktop */
```

## Malicious usage

**Attacker view** — Walking window titles is window discovery: seeing which apps are open and whether a target app is present (MITRE T1010). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. A process with no normal GUI work enumerating windows, or a callback pointing into executable private memory, is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
