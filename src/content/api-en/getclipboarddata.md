---
name: GetClipboardData
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Reads data from the clipboard in a chosen format — the paste step itself.
why_use: >-
  To bring copied text/images into your program. <b>The handle belongs to Windows — read it, never free it.</b>
related: [OpenClipboard, SetClipboardData, IsClipboardFormatAvailable]
pitfalls:
  - "Lock the handle with GlobalLock to read, then GlobalUnlock. Copy the data before CloseClipboard — after closing it may be gone."
  - "Returns `NULL` if that format is absent — check first with IsClipboardFormatAvailable."
keywords: [get clipboard, paste]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE GetClipboardData(
  UINT uFormat
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uFormat | <span class="sal sal-in">[in]</span> | UINT | The format you want, e.g. `CF_UNICODETEXT` |

## Values

**[uFormat (CF_*) Values →](/gwapi/en/api/getclipboarddata/values/)**

## Terms

| Term | Explanation |
|---|---|
| `UINT` | 32-bit unsigned integer |
| `HANDLE` | Handle of a Windows object (file, event, etc.) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Data handle, or `NULL` if that format is absent / on failure.

## Example

```c
OpenClipboard(hwnd);
HANDLE h = GetClipboardData(CF_UNICODETEXT);
if (h) {
    const WCHAR* text = (const WCHAR*)GlobalLock(h);
    /* copy/use text */
    GlobalUnlock(h);
}
CloseClipboard();
```


## Malicious usage

**Attacker view** — **Technique — Clipboard theft (MITRE ATT&CK T1115).** Malware calls `GetClipboardData(CF_UNICODETEXT)` on a timer to steal everything copied (passwords, seed phrases).

**Defender view** — An unknown process reading the clipboard continuously is visible to EDR.

Defense — Enable password-manager auto-clear, and never put a seed phrase on the clipboard.
