---
title: "Conventions: NULL, BOOL and Success Values"
description: "NULL vs INVALID_HANDLE_VALUE, BOOL, HRESULT, NTSTATUS — how to check each."
---

**Each API family says "nothing" / "success" differently**: `NULL`, `INVALID_HANDLE_VALUE`, `TRUE/FALSE`, `S_OK`, `NTSTATUS`. Wrong check = failure treated as success = crash later. Every gwapi page states its check.

## NULL vs 0 vs nullptr

| Value | What | Use |
|---|---|---|
| NULL | Macro: `((void*)0)` in C, often `0` in C++ | Pointer/handle "is nothing"; most common in WinAPI |
| 0 | Number zero | Number parameters |
| nullptr | C++ pointer-only "nothing" | Your C++ code; fine to pass to WinAPI |
| INVALID_HANDLE_VALUE | `(HANDLE)-1` | Failure return of [CreateFileW](/gwapi/en/api/createfilew/), [FindFirstFileW](/gwapi/en/api/findfirstfilew/) — not NULL |
| INVALID_SOCKET | All-ones (~0) | Failed Winsock [socket](/gwapi/en/api/socket/) |

> **Most common mistake:** checking `CreateFileW` with `== NULL`. Failure is `INVALID_HANDLE_VALUE` (-1); check slips past, -1 handle breaks later. ([Handle guide](/gwapi/en/guides/what-is-a-handle/).)

## BOOL vs bool — never compare with TRUE

`BOOL` is an `int`, not C++ `bool`. `FALSE`=0, `TRUE`=1, but **any non-zero = yes**; some APIs return 2 or -1 on success. `if (result == TRUE)` misreads success as failure. Use `if (result)` / `if (!result)`.

Watch [GetMessageW](/gwapi/en/api/getmessagew/): >0 message, 0 `WM_QUIT`, -1 failure. `while (GetMessageW(...))` never stops on failure (-1 is non-zero). Check all three.

## HRESULT / NTSTATUS — sign decides

| System | Where | Success | Check |
|---|---|---|---|
| HRESULT | COM | `S_OK` (0); `S_FALSE` (1) also success, with a note | `SUCCEEDED(hr)` / `FAILED(hr)` |
| NTSTATUS | NT/kernel (Nt*, Zw*, BCrypt) | 0 and positive (0x4... = warning) | `NT_SUCCESS(st)` |
| LSTATUS | Registry | Returns `ERROR_SUCCESS` (0) | `status != ERROR_SUCCESS` |
| BOOL + GetLastError | Most WinAPI | Non-zero / not NULL | Return first; [GetLastError](/gwapi/en/api/getlasterror/) only on failure |

Don't check `== 0` yourself — macros handle S_FALSE and NTSTATUS warnings.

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

- Read each API's failure return first; don't guess.
- Avoid `== TRUE`, `== S_OK`, `== 0` (NTSTATUS).
- Checking both NULL and INVALID_HANDLE_VALUE works, but knowing which API returns what is better.

## Related

[What is a Handle](/gwapi/en/guides/what-is-a-handle/) · [What is Error Code](/gwapi/en/guides/what-is-an-error-code/) · [Conventions: Error Handling](/gwapi/en/guides/conventions-errors/) · [CreateFileW](/gwapi/en/api/createfilew/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetMessageW](/gwapi/en/api/getmessagew/)
