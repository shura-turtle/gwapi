---
name: SetClipboardData
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Puts data into the clipboard — the copy step itself.
why_use: >-
  Text, images, file lists — one format at a time. <b>After handing it over, the memory belongs to Windows</b> — do not free it yourself.
related: [OpenClipboard, EmptyClipboard, GetClipboardData, RegisterClipboardFormatW]
pitfalls:
  - "The memory must come from `GlobalAlloc(GMEM_MOVEABLE, ...)` — a plain malloc pointer will not work."
  - "On success do not GlobalFree the handle — Windows owns it now. On failure, free it yourself."
keywords: [set clipboard, copy, CF_UNICODETEXT]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE SetClipboardData(
  UINT   uFormat,
  HANDLE hMem
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uFormat | <span class="sal sal-in">[in]</span> | UINT | Data format, e.g. `CF_UNICODETEXT`, `CF_BITMAP` |
| hMem | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Memory handle holding the data. `NULL` means provide it on demand (delayed rendering) |

## Values

**[uFormat (CF_*) Values →](/gwapi/en/api/setclipboarddata/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hMem`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `UINT` | 32-bit unsigned integer |
| `HANDLE` | Handle of a Windows object (file, event, etc.) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Data handle on success, `NULL` on failure.

## Example

```c
const WCHAR* text = L"Hello";
HGLOBAL h = GlobalAlloc(GMEM_MOVEABLE,
                        (wcslen(text) + 1) * sizeof(WCHAR));
wcscpy((WCHAR*)GlobalLock(h), text);
GlobalUnlock(h);
OpenClipboard(hwnd);
EmptyClipboard();
SetClipboardData(CF_UNICODETEXT, h); /* h now belongs to Windows */
CloseClipboard();
```


## Malicious usage

**Attacker view** — **Technique — clipper / clipboard replacement.** Malware watches what the user copies and, when it looks like a crypto wallet address, silently replaces it with the attacker's address via `SetClipboardData`. If the user pastes without checking, the money is lost.

**Defender view** — The clipboard owner being an unknown process, or the clipboard changing without user action (watch WM_CLIPBOARDUPDATE), is suspicious.

Defense — Before sending, carefully compare the first/last characters of the address.
