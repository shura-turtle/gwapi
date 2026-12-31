---
name: GetCommandLineW
dll: kernel32.dll
header: processenv.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Returns the full command-line string the program was started with — program name and arguments together.
why_use: >-
  When you want to parse arguments yourself or log them verbatim. For pre-split arguments, use CommandLineToArgvW.
related: [CommandLineToArgvW, GetStartupInfoW, CreateProcessW]
pitfalls:
  - "The returned string belongs to the system — do not modify it or free it."
  - "The program-name part may be quoted — parsing it yourself must follow the quoting rules."
keywords: [command line, arguments, argv, GetCommandLineA]
last_updated: "2026-12-31"
---

## Prototype

```c
LPWSTR GetCommandLineW();
```

## Parameters

None — it takes no parameters.

## Values

**[Return value Values →](/gwapi/en/api/getcommandlinew/values/)**

## Terms

## Return value

Address of the command-line string. Do not free it.

## Example

```c
wprintf(L"cmd: %s\n", GetCommandLineW());
```

## Malicious usage

**Attacker view** — Passwords/tokens passed on a command line can be read by other processes from the process list. Malware also inspects its own arguments to guess whether it is being analysed.

**Defender view** — The CommandLine field in Sysmon Event 1 (ProcessCreate).

Defense — never put secrets on a command line.
