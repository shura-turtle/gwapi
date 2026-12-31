---
title: "Conventions: Struct Size Fields (cbSize)"
description: "The cbSize/dwSize pattern — why you write the size into a struct's first field, and the zero-init pattern."
---

**The first field of very many WinAPI structs is `cbSize` — you telling Windows "this struct is this many bytes".** Leave it out and the API fails with `ERROR_INVALID_PARAMETER`. This is one of the most common beginner "why doesn't it work?" causes.

## Think of it this way

It's like filling in a form — only if the top of the form says "this is the 2024 form" does the office know which boxes to read. Every new Windows adds new fields to structs. If your program was built with the old struct shape, its size is smaller — Windows looks at the size and decides "this program doesn't know the new fields; I'll read it the old way". That's why old programs still run on new Windows — **the size field is the version number**.

## The pattern is always these three steps

1. Start the struct all zero — `= {}` or `ZeroMemory`
2. Put `sizeof(struct)` in the size field
3. Fill in the fields you need and give it to the API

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

## Size field names — they differ per struct

| Struct | Size field | Used by |
|---|---|---|
| [STARTUPINFOW](/gwapi/en/structures/startupinfow/) | cb | [CreateProcessW](/gwapi/en/api/createprocessw/) |
| WNDCLASSEXW | cbSize | [RegisterClassExW](/gwapi/en/api/registerclassexw/) |
| [SECURITY_ATTRIBUTES](/gwapi/en/structures/security_attributes/) | nLength | CreateFileW and others |
| OSVERSIONINFOEXW | dwOSVersionInfoSize | Checking the version |
| OPENFILENAMEW | lStructSize | Open/save file dialog |
| NOTIFYICONDATAW | cbSize | System tray icon |
| INITCOMMONCONTROLSEX | dwSize | Starting common controls |

The names differ but the meaning is the same — `cb` is "count of bytes" (see the [Hungarian guide](/gwapi/en/guides/conventions-hungarian/)). When you read a struct page, first check whether the first field is the size.

## Things to know

- **If you don't zero-init**, the remaining fields hold garbage values — Windows takes them seriously and things break strangely. Always add `= {}`.
- Write `sizeof(si)`, not a literal number — if the struct changes, it follows automatically.
- Don't put in the sizeof a pointer by mistake — `sizeof(&si)` is just 8 (on x64), not the struct's size.
- You can't set the size after calling the API — it must be set before the call. Some APIs rewrite the size, so check it again if you call twice.
- Don't mix old and new struct shapes (for example WNDCLASSW and WNDCLASSEXW) — the API and the struct must pair up.

## Related

[CreateProcessW](/gwapi/en/api/createprocessw/) · [RegisterClassExW](/gwapi/en/api/registerclassexw/) · [CreateWindowExW](/gwapi/en/api/createwindowexw/) · [STARTUPINFOW](/gwapi/en/structures/startupinfow/) · [Conventions: Hungarian Notation](/gwapi/en/guides/conventions-hungarian/)
