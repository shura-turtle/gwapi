---
name: RegisterClipboardFormatW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Registers a new clipboard format by name for your program.
why_use: >-
  For copy/paste of your own data (e.g. your objects) that is not text/image. <b>The same name gives every program the same ID.</b>
related: [SetClipboardData, GetClipboardData, IsClipboardFormatAvailable]
pitfalls:
  - "Names are case-insensitive — `MyFormat` and `myformat` are the same."
  - "Pick a name containing your program's name to avoid clashing with standard formats."
keywords: [register clipboard format, custom format]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT RegisterClipboardFormatW(
  LPCWSTR lpszFormat
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpszFormat | <span class="sal sal-in">[in]</span> | LPCWSTR | Format name, e.g. `L"MyApp.Object"` |

## Values

All the values used on this page are collected here — no need to look anywhere else.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `CF_UNICODETEXT` | `13` | Unicode text (standard format) |
| `မှတ်ပုံတင် format range` | `0xC000 – 0xFFFF` | ID range returned by RegisterClipboardFormatW |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `UINT` | 32-bit unsigned integer |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Format ID (0xC000–0xFFFF), or 0 on failure.

## Example

```c
UINT myFmt = RegisterClipboardFormatW(L"MyApp.Object");
SetClipboardData(myFmt, hMem);
```
