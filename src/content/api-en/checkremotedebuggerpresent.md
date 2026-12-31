---
name: CheckRemoteDebuggerPresent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether another process has a debugger attached. IsDebuggerPresent
  only works for yourself; this takes a handle and can check others too.
why_use: >-
  When you want to know whether someone is debugging a program you are
  watching. It is also part of anti-debug checks.
related: [IsDebuggerPresent, OpenProcess, DebugActiveProcess]
pitfalls:
  - "The answer is not the return value — it is in the BOOL that pbDebuggerPresent points to. The return only says whether the API succeeded/failed. Don't mix the two up."
  - "The handle needs PROCESS_QUERY_INFORMATION (or PROCESS_QUERY_LIMITED_INFORMATION) access."
keywords: [anti-debug, remote debugger, check debugger]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CheckRemoteDebuggerPresent(
  HANDLE hProcess,
  PBOOL  pbDebuggerPresent
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process to check. For yourself, pass `GetCurrentProcess()` |
| pbDebuggerPresent | <span class="sal sal-out">[out]</span> | PBOOL | Address of a `BOOL` to receive the answer. Becomes `TRUE` if a debugger is present |

## Values

All values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | A debugger is present |
| `FALSE` | `0x0` | No debugger |

## Terms

| Term | Meaning |
|---|---|
| `HANDLE` | A handle given by Windows. Not the process itself — a number that says "use this one". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PBOOL` | Address of where a `BOOL` value goes (pointer). The API writes the answer there |
| `BOOL` | True/false value |

## Return value

Returns `TRUE` if the API succeeds, with the real answer in `*pbDebuggerPresent`. `FALSE` + `GetLastError()` on failure.

## Example

```c
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, pid);
if (h) {
    BOOL debugged = FALSE;
    if (CheckRemoteDebuggerPresent(h, &debugged))
        printf("debugger %s\n", debugged ? "present" : "absent");
    CloseHandle(h);
}
```

## Malicious usage

**Attacker view** — **Technique — Anti-debugging (MITRE ATT&CK T1622).** Because `CheckRemoteDebuggerPresent` can check whether a specified process has a debugger attached, malware can check not only itself but other processes too. Going one step beyond `IsDebuggerPresent`, it can catch some evasions that directly patch the PEB flag, so it is often combined as one anti-debug layer. If a debugger is found, the malware stops, sleeps, or changes path to deceive the analyst.

**Defender view** — With no event log, it only shows as a signal in binary analysis — a binary importing many anti-debug functions is more suspicious. Compare sandbox behavior with and without a debugger.

Defense — make the analysis environment resemble a normal user machine, and give samples with anti-analysis more time.
