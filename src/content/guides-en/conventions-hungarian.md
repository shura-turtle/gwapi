---
title: "Conventions: Hungarian Notation"
description: "dw/lp/h/b/cch/cb prefixes: type encoded in the name."
---

**WinAPI names encode the type in the first letters** — `dwSize`, `lpBuffer`, `hFile`. Hungarian notation (Charles Simonyi, Microsoft). Read it and a signature tells you each parameter.

## Prefixes

| Prefix | Type | Example | Meaning |
|---|---|---|---|
| dw | DWORD (32-bit) | dwSize, dwFlags | Flags, sizes |
| w | WORD (16-bit) | parts of wParam | Word number |
| b | BYTE / BOOL | bData, bSuccess | Check context |
| n | int | nCount, nResult | Can be negative |
| i | int / index | iItem | Index |
| u | UINT | uMsg, uFlags | No negatives |
| l / ul | LONG / ULONG | lResult, ulSize | 32-bit (LONG is 32-bit on Windows) |
| h | HANDLE | hFile, hProcess, hwnd, hdc | [Handle](/gwapi/en/guides/what-is-a-handle/) |
| p | pointer | pBuffer, pData | [Address](/gwapi/en/guides/what-is-a-pointer/) |
| pp | pointer to pointer | ppvObject | API writes a pointer back here |
| lp | long pointer | lpBuffer, lpName | Just a pointer; "long" is a 16-bit leftover |
| sz | zero-terminated string | szName[64] | String array ending in 0 |
| wsz | wide string | wszPath[260] | Unicode string array ([W vs A](/gwapi/en/guides/what-is-unicode/)) |
| psz / pwsz | LPSTR / LPWSTR | pszName, pwszPath | String address; pwsz = Unicode |
| lpsz / lpwsz | LPSTR / LPWSTR | lpszName, lpwszPath | Same, older spelling |
| cch | count of characters | cchBuffer | Often including ending 0 |
| cb | count of bytes | cbSize, cbRead | Bytes |
| f | BOOL flag | fSuccess, fInherit | Yes/no |
| fn / pfn | function pointer | pfnCallback | Function address |
| rg / a | array | rgItems, aValues | rg = range |
| g_ / s_ / m_ | global / static / member | g_hInstance, m_dwCount | Scope, not type |

## Type names

| Type | Really is | Meaning |
|---|---|---|
| LPWSTR / LPCWSTR | wchar_t* / const wchar_t* | Unicode string; C = const |
| LPSTR / LPCSTR | char* / const char* | ANSI string, old |
| LPVOID / PVOID | void* | Unspecified address |
| LPBYTE / PBYTE | BYTE* | Byte address |
| LPDWORD / PDWORD | DWORD* | API writes a number back here |
| HWND / HINSTANCE / HMODULE | handles | H = handle: window / program / DLL |
| WPARAM / LPARAM / LRESULT | pointer-sized | Message values (64-bit on x64) |
| SIZE_T / UINT_PTR | pointer-sized | Memory size / address-sized number |

> **[in] / [out] / [in,out]** before a parameter: you give it / API writes back / both. `lp`/`p` + [out] → pass `&variable`.

```c
HANDLE hFile = CreateFileW(
    L"data.txt",        // lpFileName  : a string address
    GENERIC_READ,       // dwDesiredAccess : DWORD flags
    FILE_SHARE_READ,    // dwShareMode
    NULL,               // lpSecurityAttributes
    OPEN_EXISTING,      // dwCreationDisposition
    0,                  // dwFlagsAndAttributes
    NULL);              // hTemplateFile : a handle

DWORD cbRead = 0;       // cb = count of bytes
BYTE  buffer[256];
ReadFile(hFile, buffer, sizeof(buffer), &cbRead, NULL);
```

- Your own code: meaningful names beat prefixes (`fileSize` > `dwSize`). Reading WinAPI needs it.
- Change type without renaming → prefix lies.
- `cch` (characters) ≠ `cb` (bytes); Unicode 1 char = 2 bytes. Mixing overflows buffers.
- `b` is ambiguous: BYTE or BOOL, only the declaration says.

## Related

[CreateFileW](/gwapi/en/api/createfilew/) · [ReadFile](/gwapi/en/api/readfile/) · [What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Pointer / Buffer](/gwapi/en/guides/what-is-a-pointer/) · [What is Unicode / W vs A](/gwapi/en/guides/what-is-unicode/)
