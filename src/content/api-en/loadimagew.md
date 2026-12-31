---
name: LoadImageW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Loads icons, cursors, and bitmaps from a resource or a file, with size control.
why_use: >-
  More capable than LoadIconW/LoadCursorW — <b>loading from file, resizing, bitmaps</b>, all in one API.
related: [LoadIconW, LoadCursorW, CreateWindowExW]
pitfalls:
  - "With `LR_SHARED`, do not destroy it yourself. Without it, clean up with DestroyIcon/DestroyCursor/DeleteObject."
  - "Loading from a file needs `LR_LOADFROMFILE` and hInst as `NULL`."
keywords: [load icon, load bitmap, load image, LoadImageA]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE LoadImageW(
  HINSTANCE hInst,
  LPCWSTR   name,
  UINT      type,
  int       cx,
  int       cy,
  UINT      fuLoad
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInst | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HINSTANCE | Handle of the program/DLL holding the resource. `NULL` for files/system images |
| name | <span class="sal sal-in">[in]</span> | LPCWSTR | Resource name / `MAKEINTRESOURCEW(id)` / file path |
| type | <span class="sal sal-in">[in]</span> | UINT | Image type: `IMAGE_ICON`, `IMAGE_CURSOR`, `IMAGE_BITMAP` |
| cx / cy | <span class="sal sal-in">[in]</span> | int | Desired width/height. 0 means original size |
| fuLoad | <span class="sal sal-in">[in]</span> | UINT | Load flags, e.g. `LR_LOADFROMFILE`, `LR_SHARED` |

## Values

**[type (IMAGE_*), fuLoad (LR_*) Values →](/gwapi/en/api/loadimagew/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hInst`** — handle of the DLL/module. Where you get it: LoadLibraryW / GetModuleHandleW. Required rights: only within the rights requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINSTANCE` | Handle of a program/DLL — the same as HMODULE |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |
| `UINT` | 32-bit unsigned integer |
| `int` | 32-bit integer (can be negative) |
| `HANDLE` | Handle of a Windows object (file, event, etc.) |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

Image handle (HICON/HCURSOR/HBITMAP) on success, `NULL` on failure.

## Example

```c
HICON icon = (HICON)LoadImageW(NULL, L"app.ico", IMAGE_ICON,
                               32, 32, LR_LOADFROMFILE);
```


## Malicious usage

**Attacker view** — **Technique — fake-icon deception.** Malware loads a folder/document icon with LoadImageW and puts it on its window/shortcut so users think it is genuine. Swapping resource icons is also used in phishing.

**Defender view** — The icon itself is not a signal. Users should notice icon/file-type mismatches (e.g. an .exe with a PDF icon).

Defense — Show file extensions and never trust an icon alone.
