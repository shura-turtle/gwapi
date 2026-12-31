---
name: ExitProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Ends the whole current process with an exit code. It never returns.
why_use: >-
  Reporting the result to the caller (parent/shell) when the program finishes.
related: [TerminateProcess, GetExitCodeProcess, ExitThread]
pitfalls:
  - "It runs DLL cleanup (DLL_PROCESS_DETACH); TerminateProcess does not. That is the difference."
  - "Unflushed buffered data can be lost — save before exiting."
keywords: [exit, quit, exit code]
last_updated: "2026-12-31"
---

## Prototype

```c
VOID ExitProcess(
  UINT uExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| uExitCode | <span class="sal sal-in">[in]</span> | UINT | Exit code the parent reads with GetExitCodeProcess; usually `0` = success |

## Values

**[uExitCode Values →](/gwapi/en/api/exitprocess/values/)**

## Terms

| Term | Explanation |
|---|---|
| `UINT` | 32-bit unsigned integer; same size as DWORD, different meaning |

## Return value

Never returns — the process is over.

## Example

```c
if (!save_data()) ExitProcess(1);
ExitProcess(0);
```

## Malicious usage

**Attacker view** — Malware exits immediately when it spots analysis, or leaves quickly after its work to reduce traces; the exit code can also carry a signal.

**Defender view** — Defense — record process exits too, with Sysmon Event 5 (ProcessTerminate).
