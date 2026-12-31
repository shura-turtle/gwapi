---
name: AllocConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Creates a new console window for a process that has none (such as a GUI app).
  Afterwards stdin/stdout/stderr point at that console.
why_use: >-
  Used when you want printf output while debugging a GUI app, or need to print from a service that has no console.
related: [FreeConsole, AttachConsole, GetConsoleWindow, WriteConsoleW]
pitfalls:
  - "Fails if the process already has a console — ERROR_ACCESS_DENIED (5). Check GetConsoleWindow() for NULL first."
  - "After AllocConsole, the CRT stdout (printf) does not always follow automatically — reconnect it with freopen_s(\"CONOUT$\", \"w\", stdout)."
keywords: [console, alloc console, debug console, CONOUT$]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AllocConsole(void);
```

## Parameters

No parameters.

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | TRUE (non-zero) / FALSE (0). Used to report success or failure |
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`. `ERROR_ACCESS_DENIED` (5) if a console already exists.

## Example

```c
if (GetConsoleWindow() == NULL) {
    AllocConsole();
    FILE* f;
    freopen_s(&f, "CONOUT$", "w", stdout);
    printf("debug console ready\n");
}
```

## Malicious usage

**Attacker view** — Malware disguised as a GUI app may open a console behind the scenes to run shell commands, or wire a reverse shell's input/output to a console. It is often paired with GetConsoleWindow + ShowWindow(SW_HIDE) to hide the window.

**Defender view** — A console window suddenly appearing from a GUI process, and cmd.exe/powershell.exe spawned by a GUI app.

Defense — watch the process tree with Sysmon Event 1 (ProcessCreate) and alert on unusual parent-child relationships.
