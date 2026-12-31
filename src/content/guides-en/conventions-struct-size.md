---
title: "Conventions: Struct Size Fields (cbSize)"
description: "Why structs start with cbSize/dwSize, and the zero-init pattern."
---

**Many structs start with `cbSize`: you tell Windows the struct's byte size.** Omit it → `ERROR_INVALID_PARAMETER`. The size field is the version number: new Windows adds fields, old programs report the old size and get read the old way.

## Pattern: three steps

1. Zero-init: `= {}` or `ZeroMemory`
2. Size field = `sizeof(struct)`
3. Fill fields, call API

```c
// Pattern: zero everything with {} -> set the size field -> use it
STARTUPINFOW si = { sizeof(si) };        // cb = my struct's size
PROCESS_INFORMATION pi = {};
CreateProcessW(NULL, cmdLine, NULL, NULL, FALSE,
               0, NULL, NULL, &si, &pi);

WNDCLASSEXW wc = {};
wc.cbSize = sizeof(wc);                  // without this, RegisterClassExW fails
wc.lpfnWndProc = WndProc;
wc.hInstance = hInstance;
wc.lpszClassName = L"MyWindowClass";
RegisterClassExW(&wc);

// SECURITY_ATTRIBUTES — nLength is the size field
SECURITY_ATTRIBUTES sa = { sizeof(sa), NULL, TRUE };
```

## Size field names differ

| Struct | Size field | Used by |
|---|---|---|
| [STARTUPINFOW](/gwapi/en/structures/startupinfow/) | cb | [CreateProcessW](/gwapi/en/api/createprocessw/) |
| WNDCLASSEXW | cbSize | [RegisterClassExW](/gwapi/en/api/registerclassexw/) |
| [SECURITY_ATTRIBUTES](/gwapi/en/structures/security_attributes/) | nLength | CreateFileW and others |
| OSVERSIONINFOEXW | dwOSVersionInfoSize | Version check |
| OPENFILENAMEW | lStructSize | Open/save dialog |
| NOTIFYICONDATAW | cbSize | System tray icon |
| INITCOMMONCONTROLSEX | dwSize | Common controls init |

Same meaning, different names. `cb` = "count of bytes" ([Hungarian guide](/gwapi/en/guides/conventions-hungarian/)). Check a struct's first field first.

- **No zero-init** = garbage in other fields, strange breakage. Always `= {}`.
- `sizeof(si)`, not a literal number.
- Not `sizeof(&si)` — that's 8 (pointer, x64).
- Set size before the call. Some APIs rewrite it; re-check before a second call.
- Don't mix old/new shapes (WNDCLASSW vs WNDCLASSEXW); API and struct must pair.

## Related

[CreateProcessW](/gwapi/en/api/createprocessw/) · [RegisterClassExW](/gwapi/en/api/registerclassexw/) · [CreateWindowExW](/gwapi/en/api/createwindowexw/) · [STARTUPINFOW](/gwapi/en/structures/startupinfow/) · [Conventions: Hungarian Notation](/gwapi/en/guides/conventions-hungarian/)
