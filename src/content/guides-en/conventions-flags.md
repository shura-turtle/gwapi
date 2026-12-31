---
title: "Conventions: Bit Flags"
description: "Combining flags with OR, testing with &, clearing with ~ — and how to combine access rights like dwDesiredAccess."
---

**Very many WinAPI parameters pack lots of choices into a single number — each bit is one switch.** That's why you write `GENERIC_READ | GENERIC_WRITE`, combining with `|`. These are called bit flags.

## Think of it this way

It's like a row of light switches in a room — each switch turns one light on or off. The state of the whole row can be recorded as one number. "Lights 1 and 3 on" means flipping switches 1 and 3. Each flag's value doubles — 1, 2, 4, 8, 16... — so no combination can be confused with another.

## The four basic operations

| Doing | Written as | Meaning |
|---|---|---|
| Add / combine | `flags |= FLAG_A` / `FLAG_A \| FLAG_B` | OR — flip the switch on |
| Test if present | `(flags & FLAG_A) != 0` | AND — look whether that switch is on |
| Remove | `flags &= ~FLAG_A` | AND with the inverse (~) — flip the switch off, leave the rest untouched |
| Toggle | `flags ^= FLAG_A` | XOR — on becomes off, off becomes on |

> **Don't combine with +:** `FLAG_A + FLAG_B` sometimes looks like it gives the right answer, but adding the same flag twice carries the bit into the next one and it becomes a different flag. With `|`, combining the same flag twice does nothing.

## Flags vs enum

An enum is "choose exactly one" — for example `OPEN_EXISTING`, `CREATE_ALWAYS` (dwCreationDisposition) you pick just one; they can't be combined. Flags are "combine as many as you like" — things like `dwDesiredAccess` and `dwShareMode`. Which is which is stated in the API page's parameter description and its values page. Sometimes one part inside a flag group behaves like an enum (for example the type bits inside a window style) — for those, you extract with a mask and then test.

## In code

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

With access rights, what matters is **asking only for what you need** — asking for everything, like `PROCESS_ALL_ACCESS`, easily gets `ERROR_ACCESS_DENIED` for lack of permission, while asking for just the two you need often succeeds. Details are in the [Process Access guide](/gwapi/en/guides/process-access/).

## Things to know

- Don't test `flags == FLAG_A` — if other flags are present it won't be equal. Test `(flags & FLAG_A) != 0`.
- A parameter documented "Reserved — set to 0" stays 0 — it may gain a meaning in a future Windows.
- Don't write flag values as raw numbers — write the name (`GENERIC_READ`) so a reader understands.
- [MessageBoxW](/gwapi/en/api/messageboxw/)'s `MB_OK | MB_ICONINFORMATION` is flags too — combining the button kind and the icon.

## Related

[CreateFileW](/gwapi/en/api/createfilew/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetFileAttributesW](/gwapi/en/api/getfileattributesw/) · [MessageBoxW](/gwapi/en/api/messageboxw/) · [Process Access](/gwapi/en/guides/process-access/) · [Conventions: Hungarian Notation](/gwapi/en/guides/conventions-hungarian/)
