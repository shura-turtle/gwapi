---
title: "Conventions: Bit Flags"
description: "Combine flags with OR, test with &, clear with ~. E.g. dwDesiredAccess."
---

**Many WinAPI parameters pack choices into one number — each bit is one switch.** Combine with `|`: `GENERIC_READ | GENERIC_WRITE`. Flag values double (1, 2, 4, 8...) so combinations never collide.

| Doing | Written as | Meaning |
|---|---|---|
| Add / combine | `flags \|= FLAG_A` / `FLAG_A \| FLAG_B` | OR — switch on |
| Test | `(flags & FLAG_A) != 0` | AND — is it on? |
| Remove | `flags &= ~FLAG_A` | Switch off, rest untouched |
| Toggle | `flags ^= FLAG_A` | XOR — flip |

> **Don't combine with +:** adding the same flag twice carries into the next bit = a different flag. `|` twice does nothing.

## Flags vs enum

Enum = pick exactly one (`OPEN_EXISTING`, `CREATE_ALWAYS`); can't combine. Flags = combine freely (`dwDesiredAccess`, `dwShareMode`). The API page/values page says which. Some flag groups contain enum-like bits (window style type bits): extract with a mask, then test.

```c
// Combine with OR — asking for both read and write access
HANDLE hFile = CreateFileW(L"data.txt",
    GENERIC_READ | GENERIC_WRITE,   // dwDesiredAccess
    FILE_SHARE_READ,                // dwShareMode
    NULL, OPEN_ALWAYS,
    FILE_ATTRIBUTE_NORMAL, NULL);

// Process — ask only for what you need (asking for all gets access denied easily)
HANDLE hProc = OpenProcess(
    PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
    FALSE, pid);

// Testing — test with &, not ==
DWORD attrs = GetFileAttributesW(L"data.txt");
if (attrs != INVALID_FILE_ATTRIBUTES &&
    (attrs & FILE_ATTRIBUTE_DIRECTORY)) {
    // it's a folder
}

// Removing — &= ~FLAG
DWORD style = WS_OVERLAPPEDWINDOW;
style &= ~WS_THICKFRAME;    // remove: can't be resized
style |= WS_VISIBLE;        // add one more
```

Access rights: **ask only what you need.** `PROCESS_ALL_ACCESS` easily gets `ERROR_ACCESS_DENIED`; two specific rights often succeed. See [Process Access](/gwapi/en/guides/process-access/).

- Never test `flags == FLAG_A` — other flags break equality. Use `(flags & FLAG_A) != 0`.
- "Reserved — set to 0" stays 0; it may gain meaning later.
- Use names (`GENERIC_READ`), not raw numbers.
- `MB_OK | MB_ICONINFORMATION` in [MessageBoxW](/gwapi/en/api/messageboxw/) is flags too.

## Related

[CreateFileW](/gwapi/en/api/createfilew/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetFileAttributesW](/gwapi/en/api/getfileattributesw/) · [MessageBoxW](/gwapi/en/api/messageboxw/) · [Process Access](/gwapi/en/guides/process-access/) · [Conventions: Hungarian Notation](/gwapi/en/guides/conventions-hungarian/)
