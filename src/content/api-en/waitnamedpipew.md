---
name: WaitNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Waits until a pipe becomes free (until there is an instance a client can connect to).
  This is an API the client side uses.
why_use: >-
  If opening a pipe with CreateFileW fails with ERROR_PIPE_BUSY (231),
  every server instance is busy. This API is used to wait a while and try again.
  You can also wait while a service is starting and the pipe has not appeared yet.
related: [CreateNamedPipeW, CallNamedPipeW, CreateFileW]
pitfalls:
  - "This API only waits — it does not actually connect. After it returns TRUE you still have to open it yourself with CreateFileW. Another client may take it while you wait and it can go busy again, so you often retry in a loop."
  - "Even if the pipe itself does not exist yet, it waits until the timeout and returns FALSE. Look at GetLastError to tell whether the server is not running or just busy."
keywords: [named pipe, ERROR_PIPE_BUSY, wait, WaitNamedPipeA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WaitNamedPipeW(
  LPCWSTR lpNamedPipeName,
  DWORD   nTimeOut
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpNamedPipeName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pipe name. The form is `\\.\pipe\name` |
| nTimeOut | <span class="sal sal-in">[in]</span> | DWORD | Longest time to wait (milliseconds). `NMPWAIT_USE_DEFAULT_WAIT` = the server's default time, `NMPWAIT_WAIT_FOREVER` = no limit |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### nTimeOut values

| Name | Hex | Meaning |
|---|---|---|
| `NMPWAIT_USE_DEFAULT_WAIT` | `0x00000000` | Use the timeout the server set |
| `NMPWAIT_WAIT_FOREVER` | `0xFFFFFFFF` | Wait until you get it |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string. The API only reads it |
| `DWORD` | 32-bit unsigned integer |
| **Instance** | Each server end of a single pipe name. If all of them are busy, a new client cannot connect |
| `BOOL` | True/false value |

## Return value

`TRUE` when the pipe becomes free. On timeout, `FALSE` + `GetLastError()` (often `ERROR_SEM_TIMEOUT` 121).

## Example

```c
HANDLE h;
for (;;) {
    h = CreateFileW(L"\\\\.\\pipe\\mypipe",
                    GENERIC_READ | GENERIC_WRITE,
                    0, NULL, OPEN_EXISTING, 0, NULL);
    if (h != INVALID_HANDLE_VALUE) break;      /* connected */
    if (GetLastError() != ERROR_PIPE_BUSY) break; /* some other error */
    if (!WaitNamedPipeW(L"\\\\.\\pipe\\mypipe", 5000))
        break;   /* waited 5 seconds and it never freed up */
}
```

## Malicious usage

**Attacker view** — An attacker can use this client API, which watches whether a pipe is available yet, to check whether a C2 pipe has appeared, and in pipe squatting — taking a normal program's pipe name in advance to trick whoever connects (T1071 / Masquerading, T1036). It can also be the pattern of waiting a while and only then moving to the next stage.

**Defender view** — What a defender should watch — in Sysmon Event 17 (PipeCreated), an unusual process creating a pipe with a normal software name.

Defense — keep a rule that checks the path and signature of the process creating the pipe, from Sysmon 17.
