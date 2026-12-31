---
title: "Conventions: NULL, BOOL and Success Values"
description: "NULL vs 0 vs nullptr, INVALID_HANDLE_VALUE, TRUE/FALSE/BOOL, S_OK/HRESULT, NTSTATUS — how to check each one."
---

**"There is nothing" and "it succeeded" are said in more than one way in WinAPI.** `NULL`, `INVALID_HANDLE_VALUE`, `TRUE/FALSE`, `S_OK`, `NTSTATUS` — each API family has its own way. Check the wrong way and you treat a failure as success, carry on, and crash.

## Think of it this way

It's like nodding "yes" meaning different things in different countries — in some places a nod means "no". Every time you call an API, first look at "how does this API say success/failure?" Every gwapi page states it in the return-value section.

## NULL vs 0 vs nullptr

| Value | What it is | How it's used |
|---|---|---|
| NULL | A macro — `((void*)0)` in C, often `0` in C++ | Says a pointer/handle "is nothing". The most common in WinAPI code |
| 0 | The number zero | For number parameters. Writing 0 where a pointer goes works, but it's unclear |
| nullptr | C++'s pointer-only "nothing" | Use this in your own C++ code — type checking is better. Passing it to WinAPI is fine |
| INVALID_HANDLE_VALUE | `(HANDLE)-1` | File APIs like [CreateFileW](/gwapi/en/api/createfilew/) and [FindFirstFileW](/gwapi/en/api/findfirstfilew/) return this on failure — not NULL! |
| INVALID_SOCKET | The all-ones value (~0) | When a Winsock [socket](/gwapi/en/api/socket/) fails |

> **The most common mistake:** checking a `CreateFileW` result with `== NULL`. On failure it returns `INVALID_HANDLE_VALUE` (-1), so the check slips past, you keep using the -1 handle, and it breaks later. This is also in the [handle guide](/gwapi/en/guides/what-is-a-handle/).

## BOOL vs bool — don't compare with TRUE

`BOOL` is not C++ `bool` — it's an `int`. `FALSE` = 0 and `TRUE` = 1 are defined, but **any non-zero value must be taken as "yes"**. Some APIs return a value other than 1 on success (for example 2, or -1), so checking `if (result == TRUE)` makes you treat a success as a failure. Check with `if (result)` / `if (!result)` only.

An example to watch — [GetMessageW](/gwapi/en/api/getmessagew/) returns greater than 0 when it gets a message, 0 for `WM_QUIT`, and -1 on failure. Since -1 is "not zero", writing `while (GetMessageW(...))` means the loop never stops when it fails. You have to check all three cases separately.

## HRESULT and NTSTATUS — decided by sign

| System | Where | Success is | How to check |
|---|---|---|---|
| HRESULT | COM APIs | `S_OK` (0); `S_FALSE` (1) is also success — "succeeded, but with a special note" | `SUCCEEDED(hr)` / `FAILED(hr)` |
| NTSTATUS | NT / kernel-side APIs (Nt*, Zw*, BCrypt) | 0 and positive values (0x4... is a warning) | `NT_SUCCESS(st)` |
| LSTATUS | Registry APIs | `ERROR_SUCCESS` (0) itself is returned | `if (status != ERROR_SUCCESS)` |
| BOOL + GetLastError | Most of WinAPI | Non-zero / not NULL | Check the return first; only on failure, [GetLastError](/gwapi/en/api/getlasterror/) |

It's easy to take `S_FALSE` as a failure, or an NTSTATUS warning (positive) as an error. The macros get this distinction right, so don't check `== 0` yourself — use the macros.

## In code

```c
// File API — INVALID_HANDLE_VALUE on failure
HANDLE hFile = CreateFileW(L"data.txt", GENERIC_READ,
                           0, NULL, OPEN_EXISTING, 0, NULL);
if (hFile == INVALID_HANDLE_VALUE) { /* look at GetLastError() */ }

// Most other handle APIs — NULL on failure
HANDLE hProc = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, pid);
if (hProc == NULL) { /* look at GetLastError() */ }

// BOOL — don't check == TRUE; non-zero is success
if (!WriteFile(hFile, buf, len, &written, NULL)) { /* failed */ }

// HRESULT — use the SUCCEEDED / FAILED macros (S_FALSE is success too)
HRESULT hr = SomeComCall();
if (FAILED(hr)) { /* failed */ }

// NTSTATUS — the NT_SUCCESS macro (0 and positives are success/warning)
NTSTATUS st = NtSomeCall();
if (!NT_SUCCESS(st)) { /* failed */ }
```

## Things to know

- Read each API's "what comes back on failure" on its page first — don't guess the check.
- Avoid exact comparisons like `== TRUE`, `== S_OK`, `== 0` (for NTSTATUS) — use the macros / the non-zero check.
- If you want to check a handle against both NULL and INVALID_HANDLE_VALUE, you can write both — but knowing which API returns what is better.

## Related

[What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Error Code](/gwapi/en/guides/what-is-an-error-code/) · [Conventions: Error Handling](/gwapi/en/guides/conventions-errors/) · [CreateFileW](/gwapi/en/api/createfilew/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetMessageW](/gwapi/en/api/getmessagew/)
