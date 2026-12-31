---
name: EnumPropsExW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the properties attached to a window (name + handle pairs) one by one. For each one it calls your callback function.
why_use: >-
  Used to check what data was attached to a window with `SetPropW`, for example while debugging.
related: [EnumWindows, IsWindow, GetClassNameW, GetWindowTextW]
pitfalls:
  - "It returns -1 when there are no properties. This is easily mistaken for an error."
  - "If the callback returns `TRUE` it keeps going; if it returns `FALSE` it stops."
keywords: [enum props, window property list, SetProp, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumPropsExW(
  HWND            hWnd,
  PROPENUMPROCEXW lpEnumFunc,
  LPARAM          lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hWnd | <span class="sal sal-in">[in]</span> | HWND | Handle of the window whose properties to look at |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | PROPENUMPROCEXW | The callback function called for each property |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HWND` | The handle of a window. Not the window itself — a number shown to Windows |
| **Window property** | A data handle attached to a window under a name. Attached with `SetPropW`, read back with `GetPropW` |
| `LPARAM` | Your own data number/address passed on to the callback. You decide what it means |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |

## Return value

The last value returned by the callback. It returns -1 if the window has no properties at all.

## Example

```c
BOOL CALLBACK Cb(HWND hwnd, LPWSTR name, HANDLE data, ULONG_PTR l) {
    wprintf(L"%s = %p\n", name, data);
    return TRUE;   /* keep going */
}
EnumPropsExW(hwnd, Cb, 0);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). Listing window properties can also probe data other programs attached to windows (MITRE ATT&CK T1055 / T1082).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process enumerating window properties, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
