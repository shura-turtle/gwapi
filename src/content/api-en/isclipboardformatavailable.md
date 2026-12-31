---
name: IsClipboardFormatAvailable
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Checks whether the clipboard holds a format you want (text, image). Used to enable/disable Paste.
why_use: >-
  To know in advance whether Paste can work. <b>No need to open the clipboard</b> to check.
related: [GetClipboardData, OpenClipboard, RegisterClipboardFormatW]
pitfalls:
  - "The clipboard can change between checking and reading — handle GetClipboardData returning `NULL`."
keywords: [can paste, check clipboard format]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL IsClipboardFormatAvailable(
  UINT format
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| format | <span class="sal sal-in">[in]</span> | UINT | Format to check, e.g. `CF_UNICODETEXT` |

## Values

**[format (CF_*) Values →](/gwapi/en/api/isclipboardformatavailable/values/)**

## Terms

| Term | Explanation |
|---|---|
| `UINT` | 32-bit unsigned integer |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Non-zero if that format is present, 0 if not.

## Example

```c
EnableWindow(pasteBtn,
             IsClipboardFormatAvailable(CF_UNICODETEXT));
```
