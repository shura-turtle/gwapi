---
name: LoadIconW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Gets an icon image. The little picture that appears in a window's top-left corner and on the taskbar.
why_use: >-
  Set an icon in the window class and your picture appears in the title bar and taskbar. <b>You can start by trying the ready-made `IDI_APPLICATION`.</b>
related: [RegisterClassExW, LoadCursorW, CreateWindowExW]
pitfalls:
  - "If you need icons in various sizes, LoadImageW is better than this. This API only gives the standard size."
keywords: [load icon, LoadIconA, icon image, IDI_APPLICATION]
last_updated: "2026-12-30"
---

## Prototype

```c
HICON LoadIconW(
  HINSTANCE hInstance,
  LPCWSTR   lpIconName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hInstance | <span class="sal sal-in">[in]</span> | HINSTANCE | Module containing the resource. `NULL` for a ready-made icon |
| lpIconName | <span class="sal sal-in">[in]</span> | LPCWSTR | Icon name. For ready-made ones, `IDI_APPLICATION`, `IDI_ERROR`, `IDI_WARNING` |

## Values

**[lpIconName (IDI_*) Values →](/gwapi/en/api/loadiconw/values/)**

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hInstance`** — handle to a DLL/module. Obtained from: LoadLibraryW / GetModuleHandleW. Required access: only what was requested when it was opened.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HINSTANCE` | Handle to a program/DLL — the same as HMODULE |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value

On success, an icon handle; on failure, `NULL`.

## Example

```c
wc.hIcon = LoadIconW(NULL, IDI_APPLICATION);
```
