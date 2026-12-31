---
name: EnumObjects
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the pens or brushes of a device context (DC) one by one. For each one it calls your callback function.
why_use: >-
  Used when you want the list of pen/brush types a printer or screen DC supports. Rarely used today, but it shows up in old GDI code.
related: [GetDC, CreatePen, CreateSolidBrush, GetObjectW]
pitfalls:
  - "`type` can only be `OBJ_PEN` or `OBJ_BRUSH`. It does not enumerate every kind of GDI object."
  - "If the callback returns non-zero it keeps going; if it returns 0 it stops."
keywords: [enum objects, gdi pen brush list, device context, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumObjects(
  HDC          hdc,
  int          type,
  GOBJENUMPROC lpFunc,
  LPARAM       lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Handle of the device context to look at |
| type | <span class="sal sal-in">[in]</span> | int | `OBJ_PEN` = pens, `OBJ_BRUSH` = brushes |
| lpFunc | <span class="sal sal-in">[in]</span> | GOBJENUMPROC | The callback function called for each object |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context. Like a ticket number Windows gives you for drawing on a screen/printer |
| `LPARAM` | Your own data number/address passed on to the callback. You decide what it means |
| **Callback** | Windows calling back a function you wrote when the time comes. You give the address, Windows calls it |
| **LOGPEN / LOGBRUSH** | Structs holding a pen/brush's details (color, width, style). The callback receives the address of one of these structs |

## Return value

The last value returned by the callback. It returns 0 if there are no objects to enumerate.

## Example

```c
int CALLBACK Cb(LPVOID obj, LPARAM l) {
    LOGPEN *pen = (LOGPEN *)obj;
    printf("pen style=%u width=%ld color=%06lX\n",
           pen->lopnStyle, pen->lopnWidth.x, pen->lopnColor);
    return 1;   /* keep going */
}
HDC hdc = GetDC(NULL);
EnumObjects(hdc, OBJ_PEN, Cb, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — Callback APIs are abused for shellcode execution: the API calls a function pointer the attacker controls (conceptually, like the VX-API `MpfSceVia*` family). It is one of the techniques under MITRE ATT&CK T1055 (Process Injection).

**Defender view** — There is no dedicated Sysmon event for this API; only EDR API monitoring sees it. A callback address pointing into executable private memory instead of a normal module, or an unusual process calling GDI enumeration, is suspicious.

Defense — alert in your EDR on enum API calls whose callback address points into executable private memory.
