---
name: EnumChildWindows
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through all child windows under one window — grandchildren included — one by one.
why_use: >-
  Used to find controls like buttons and edit boxes inside an app, or to inspect a UI from outside.
related: [EnumWindows, EnumThreadWindows, GetClassNameW, GetWindowTextW, IsWindow]
pitfalls:
  - "Passing `NULL` for `hWndParent` uses the desktop window — the same as `EnumWindows`."
  - "Children created while enumerating may or may not appear; ones that disappear may still appear."
keywords: [enum child windows, child window list, find controls, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumChildWindows(
  HWND        hWndParent,
  WNDENUMPROC lpEnumFunc,
  LPARAM      lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWndParent | <span class="sal sal-in">[in]</span> | HWND | Handle of the parent window. `NULL` means the desktop window |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WNDENUMPROC | The callback called for each child window |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| **Child window** | A window living inside another window. Controls like buttons and edit boxes are children |
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

Non-zero on success. It tends to return 0 on failure, if the callback returns `FALSE`, or if there are no children at all.

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPARAM l) {
    WCHAR cls[128];
    GetClassNameW(hwnd, cls, 128);
    wprintf(L"%p  %s\n", hwnd, cls);   /* Button, Edit, ... */
    return TRUE;   /* keep going */
}
EnumChildWindows(hwndMain, Cb, 0);
```

## Malicious usage

**Attacker view** — Walking a target app's controls maps out what is where inside it — window discovery (MITRE T1010). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. Enumerating child windows of an unrelated app, or a callback pointing into executable private memory, is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
