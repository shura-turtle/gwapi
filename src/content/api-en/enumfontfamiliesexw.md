---
name: EnumFontFamiliesExW
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Goes through fonts one by one, filtered by charset and family name. The normal API for listing fonts today.
why_use: >-
  Used to build a font picker, or to check whether a particular font is installed. Filters better than `EnumFontsW`.
related: [EnumFontsW, CreateFontW, GetDC, ReleaseDC]
pitfalls:
  - "Leave `lfFaceName` empty for all families. `DEFAULT_CHARSET` in `lfCharSet` covers all charsets — names can repeat."
  - "`dwFlags` must always be 0. There are no other values."
keywords: [enum font families, font list, charset, gdi, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumFontFamiliesExW(
  HDC            hdc,
  LPLOGFONTW     lpLogfont,
  FONTENUMPROCW  lpProc,
  LPARAM         lParam,
  DWORD          dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Handle of the device context, normally from `GetDC(NULL)` |
| lpLogfont | <span class="sal sal-in">[in]</span> | LPLOGFONTW | A `LOGFONTW` used as the filter — mainly `lfFaceName` and `lfCharSet` are looked at |
| lpProc | <span class="sal sal-in">[in]</span> | FONTENUMPROCW | The callback called for each font |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Your own data passed on to the callback |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | Must always be 0 |

## Terms

| Term | Explanation |
|---|---|
| `HDC` | Handle of a device context — the bundle of settings saying what surface/device to draw on |
| `LOGFONTW` | Structure describing one font — name (`lfFaceName`), charset (`lfCharSet`), and so on |
| **Charset** | The set of characters a font supports, e.g. ANSI or Symbol |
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
LOGFONTW lf = {0};
lf.lfCharSet = DEFAULT_CHARSET;   /* all charsets */
HDC hdc = GetDC(NULL);
EnumFontFamiliesExW(hdc, &lf, Cb, 0, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — The font list can fingerprint a machine: installed fonts hint at machine type, language, and whether it is a sandbox (MITRE T1082). As a callback API it is also abused for shellcode execution — the API calls a function pointer the attacker controls (T1055), the concept behind the VX-API `MpfSceVia*` family.

**Defender view** — There is no dedicated Sysmon event; it shows up in EDR API monitoring. A process with no need for a font list calling it — above all with a callback pointing into executable private memory — is suspicious.

Defense — use an EDR rule that checks whether callback addresses are image-backed.
