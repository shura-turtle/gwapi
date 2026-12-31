---
name: IsDebuggerPresent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  Checks whether a debugger is attached to your process.
  Returns TRUE if attached, FALSE if not.
why_use: >-
  Use it to separate code that should only run while debugging (extra logs,
  calling DebugBreak). On the other side,
  programs also use it as an anti-debug technique to check whether they are being debugged —
  it is the first check a reverse engineer runs into.
related: [CheckRemoteDebuggerPresent, DebugBreak, OutputDebugStringW]
pitfalls:
  - "Internally it only reads the BeingDebugged flag in the PEB (Process Environment Block). Setting that byte back to 0 defeats this check — do not rely on it as a security protection."
  - "It can only check your own process. For another process, use CheckRemoteDebuggerPresent."
keywords: [anti-debug, check debugger, BeingDebugged, PEB]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL IsDebuggerPresent(
  VOID
);
```

## Parameters

No parameters.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | A debugger is present |
| `FALSE` | `0x0` | No debugger |

## Terms

| Term | Explanation |
|---|---|
| **PEB** | Process Environment Block — an information struct Windows places in every process's memory. The flag for whether a debugger is attached lives here too |
| **Anti-debug** | Techniques where a program checks whether it is being debugged/reversed and changes its behavior |
| `BOOL` | True/false value. Here, `TRUE` = a debugger is present |
| `VOID` | Means nothing is passed |

## Return value

`TRUE` (nonzero) if a debugger is attached, `FALSE` (0) if not. There is essentially no error case.

## Example

```c
if (IsDebuggerPresent()) {
    OutputDebugStringW(L"debugger attached\n");
} else {
    /* running normally */
}
```


## Malicious usage

**Attacker view** — **Technique — Anti-debugging / Debugger Evasion (MITRE ATT&CK T1622).** `IsDebuggerPresent` is the simplest function for checking whether a debugger is attached to your own process, so malware often calls it right at the start and, if it finds a debugger, stops, sleeps, or shows fake behavior. The goal is to waste the analyst's time and look harmless in automated sandbox checks. This check alone is easy to bypass, so malware usually combines it with other anti-debug techniques.

**Defender view** — There is no event log for this API. For an analyst, the mere fact that a binary imports this function is a signal of possible anti-analysis intent. Compare its behavior in a sandbox run without a debugger.

Defense — configure the sandbox so it shows no signs of a debugger, and examine binaries containing anti-debug checks more carefully.
