---
name: EnumFontsW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through the fonts in one font family one by one. An older API — new code usually uses `EnumFontFamiliesExW`.
why_use: >-
  Used to list which fonts are on the machine. Give a family name and you only get fonts from that family.
related: [EnumFontFamiliesExW, CreateFontW, GetDC, ReleaseDC]
pitfalls:
  - "If the callback returns non-zero it keeps going; 0 stops it. Slightly different from the window callbacks."
  - "A DC from `GetDC(NULL)` must be given back with `ReleaseDC` when done."
keywords: [enum fonts, font list, gdi, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumFontsW(
  HDC            hdc,
  LPCWSTR        lpLogfont,
  FONTENUMPROCW  lpProc,
  LPARAM         lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Handle of the device context, normally from `GetDC(NULL)` |
| lpLogfont | <span class="sal sal-in">[in]</span> | LPCWSTR | Font family name. `NULL` gives one font from each family |
| lpProc | <span class="sal sal-in">[in]</span> | FONTENUMPROCW | The callback called for each font |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |

## Terms

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — the bundle of settings saying what surface/device to draw on |
| **Font family** | A set of fonts sharing a name. The Arial family, for example, holds regular, bold, and italic |
| `LOGFONTW` | Structure describing one font — name (`lfFaceName`), size, style, and so on |
| **Callback** | Windows calling back a function you wrote. You give the address, Windows calls it |

## Return value

The last value the callback returned. It does not mean success or failure.

## Example

```c
int CALLBACK Cb(const LOGFONTW *lf, const TEXTMETRICW *tm,
                DWORD type, LPARAM l) {
    wprintf(L"%s\n", lf->lfFaceName);
    return 1;   /* keep going */
}
HDC hdc = GetDC(NULL);
EnumFontsW(hdc, NULL, Cb, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — The font list can fingerprint a machine: installed fonts hint at machine type, language, and whether it is a sandbox (MITRE T1082). This API is also a well-known callback-execution trick — the API calls a function pointer the attacker controls to run shellcode (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. A process with no need for a font list calling it — above all with a callback pointing into executable private memory — is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
