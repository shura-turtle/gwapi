---
name: AttachConsole
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Attaches your process to another process's console.
  Afterwards your stdin/stdout go to that console.
why_use: >-
  Used with ATTACH_PARENT_PROCESS when a GUI app launched from a terminal wants to print back into that terminal (e.g. pythonw / GUI tools).
related: [AllocConsole, FreeConsole, GetConsoleWindow, WriteConsoleW]
pitfalls:
  - "Fails if you already have a console (ERROR_ACCESS_DENIED 5) — call FreeConsole first."
  - "If the target process has no console it fails with ERROR_INVALID_HANDLE (6). Common when the parent is GUI/explorer."
  - "CRT stdout does not follow automatically — reconnect with freopen_s(\"CONOUT$\", ...)."
keywords: [console, attach console, ATTACH_PARENT_PROCESS, parent terminal]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL AttachConsole(
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | PID of the process owning the console to attach to. `ATTACH_PARENT_PROCESS` ((DWORD)-1) for the parent's console |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### dwProcessId တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `ATTACH_PARENT_PROCESS` | `0xFFFFFFFF (-1)` | Attach to the parent process's console |
| `(PID)` | `—` | Attach to that PID's console |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
if (AttachConsole(ATTACH_PARENT_PROCESS)) {
    FILE* f;
    freopen_s(&f, "CONOUT$", "w", stdout);
    printf("hello from GUI app\n");
}
```

## Malicious usage

**Attacker view** — Attaching to another process's console can be the start of console injection — once attached, WriteConsoleInput can send keystrokes into that console as if typed, running commands in it (for example an admin's terminal). It generally works within the same session and integrity level.

**Defender view** — An unusual process attaching to an admin/shell console, and commands appearing in a terminal nobody typed.

Defense — run admin terminals in a separate session/integrity level, and do not leave unneeded processes in the same session.
