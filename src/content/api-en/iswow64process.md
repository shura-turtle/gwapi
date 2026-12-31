---
name: IsWow64Process
dll: kernel32.dll
header: wow64apiset.h
category: system-info
status: documented
min_windows: Windows XP SP2+
summary: >-
  Checks whether a process is running under WOW64 — that is,
  whether a 32-bit program is running on 64-bit Windows.
why_use: >-
  Debuggers, injectors, and tools check this because they must know whether the target process is 32-bit or 64-bit
  to handle its modules/memory correctly.
related: [GetNativeSystemInfo, GetSystemInfo, OpenProcess]
pitfalls:
  - "TRUE is certain — a 32-bit process running on 64-bit Windows. But FALSE has two meanings — it could be a 64-bit process, or a 32-bit process on 32-bit Windows. To distinguish, also check with GetNativeSystemInfo."
  - "Do not confuse the return value (success/failure) with the Wow64Process out value. If the API fails, the out value is meaningless."
  - "On machines such as ARM64, IsWow64Process2 is better for finer detail."
keywords: [wow64, check 32-bit, check 64-bit, process bitness]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsWow64Process(
  HANDLE hProcess,
  PBOOL  Wow64Process
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the process to check. Needs `PROCESS_QUERY_INFORMATION` (or `PROCESS_QUERY_LIMITED_INFORMATION`) access. To check yourself, `GetCurrentProcess()` |
| Wow64Process | <span class="sal sal-out">[out]</span> | PBOOL | Address of the `BOOL` that receives the answer. `TRUE` = running under WOW64 |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Query permission |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Limited query permission (easier to obtain) |
| `TRUE` | `0x1` | WOW64 (32-bit process on 64-bit Windows) |
| `FALSE` | `0x0` | Not WOW64 |

## Terms

### Handle details

A handle is a handle Windows gives you — it is not the object itself. On this page —

- **`hProcess`** — handle to a process. Obtained from: OpenProcess / CreateProcessW (NtOpenProcess on NT). Required access: must include `PROCESS_QUERY_INFORMATION`, `PROCESS_QUERY_LIMITED_INFORMATION`.
- **Do not mix types** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numeric value matches, a different type will not work.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle Windows gives you. Not the file/process itself — a number that says "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |
| **Access rights** | The permissions requested when obtaining a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |

## Return value

On success it returns `TRUE` and the answer is in `Wow64Process`. On failure, `FALSE` + `GetLastError()` — for example `ERROR_ACCESS_DENIED` (5) if the handle lacks access.

## Example

```c
BOOL wow64 = FALSE;
if (IsWow64Process(GetCurrentProcess(), &wow64))
    printf(wow64 ? "32-bit on 64-bit Windows\n"
                 : "not WOW64\n");
else
    printf("fail: %lu\n", GetLastError());
```
