---
title: "Conventions: Hungarian Notation"
description: "What dw/lp/h/b/cch/cb prefixes mean — Hungarian notation explained for beginners."
---

**The names in WinAPI code — `dwSize`, `lpBuffer`, `hFile` — tell you the type in their first few letters.** This is called Hungarian notation. It was started by Charles Simonyi at Microsoft (he was Hungarian, hence the name). Once you can read it, you can guess what each parameter is just by looking at an API signature.

## Think of it this way

It's like colour labels stuck on medicine bottles — you know what kind of thing it is before opening it. See `dw` and it's a DWORD number, see `lp` and it's an address (pointer), see `h` and it's a handle. Back before editors showed you the type when you hovered the mouse, this was genuinely useful.

## The prefix table — the ones you'll meet most

| Prefix | Type | Example | Meaning |
|---|---|---|---|
| dw | DWORD (32-bit) | dwSize, dwFlags | Double-word number — flags, sizes |
| w | WORD (16-bit) | parts of wParam | Word number |
| b | BYTE / BOOL | bData, bSuccess | Often a byte, sometimes a BOOL — check the context |
| n | int | nCount, nResult | A number that can be negative |
| i | int / index | iItem | An index number |
| u | UINT | uMsg, uFlags | A number with no negatives |
| l / ul | LONG / ULONG | lResult, ulSize | 32-bit number (LONG is 32-bit on Windows) |
| h | HANDLE | hFile, hProcess, hwnd, hdc | A handle — see the [handle guide](/gwapi/en/guides/what-is-a-handle/) |
| p | pointer | pBuffer, pData | An address — see the [pointer guide](/gwapi/en/guides/what-is-a-pointer/) |
| pp | pointer to pointer | ppvObject | The address of an address — where the API writes a pointer back |
| lp | long pointer | lpBuffer, lpName | Just a pointer — "long" is a leftover from the 16-bit days; same as p now |
| sz | zero-terminated string | szName[64] | A string array ending in 0 (s = string, z = zero) |
| wsz | wide string | wszPath[260] | A Unicode string array — see the [W vs A guide](/gwapi/en/guides/what-is-unicode/) |
| psz / pwsz | LPSTR / LPWSTR | pszName, pwszPath | A string address (p + sz); pwsz is Unicode |
| lpsz / lpwsz | LPSTR / LPWSTR | lpszName, lpwszPath | Same as psz/pwsz — lp is the older spelling |
| cch | count of characters | cchBuffer | Number of characters (often including the ending 0) |
| cb | count of bytes | cbSize, cbRead | Number of bytes |
| f | BOOL flag | fSuccess, fInherit | A yes/no flag |
| fn / pfn | function / function pointer | pfnCallback | A function's address |
| rg / a | array | rgItems, aValues | An array (rg = range) |
| g_ / s_ / m_ | global / static / member | g_hInstance, m_dwCount | Tells you the scope, not the type |

## Reading the type names themselves

The prefixes also live inside type names. The ones you'll meet most —

| Type | Really is | Meaning |
|---|---|---|
| LPWSTR / LPCWSTR | wchar_t* / const wchar_t* | Unicode string address; with C it's const (don't modify) |
| LPSTR / LPCSTR | char* / const char* | ANSI string address — the old one |
| LPVOID / PVOID | void* | An address of no specified kind |
| LPBYTE / PBYTE | BYTE* | The address of some bytes |
| LPDWORD / PDWORD | DWORD* | A DWORD address — usually where the API writes a number back |
| HWND / HINSTANCE / HMODULE | kinds of handle | Starts with H means handle — window / program / DLL |
| WPARAM / LPARAM / LRESULT | pointer-sized number | Values sent along with a message (64-bit on x64) |
| SIZE_T / UINT_PTR | pointer-sized number | A memory size / a number big enough to hold an address |

> **[in] / [out] / [in,out]:** in documentation, this mark in front of a parameter says "you give it / the API writes it back / both". If it starts with `lp` or `p` and says [out], you can tell right away that you must pass the address of your variable (`&variable`).

## Reading it in code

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

Just from the names you can tell `hFile` is a handle and `cbRead` is where the byte count comes back. That's the payoff of Hungarian notation.

## Things to know

- You don't have to force it into your own new code — a meaningful name is better (`fileSize` is clearer than `dwSize`). But you do need to read it to read WinAPI code.
- If you change a variable's type and not its name, the prefix starts lying — that's Hungarian notation's weakness.
- Don't mix up `cch` (count of characters) and `cb` (count of bytes) — in Unicode 1 character = 2 bytes, so mixing them overflows the buffer.
- `b` is never fully clear — BYTE or BOOL, you only know for sure from the declaration.

## Related

[CreateFileW](/gwapi/en/api/createfilew/) · [ReadFile](/gwapi/en/api/readfile/) · [What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Pointer / Buffer](/gwapi/en/guides/what-is-a-pointer/) · [What is Unicode / W vs A](/gwapi/en/guides/what-is-unicode/)
