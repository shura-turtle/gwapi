---
name: GetConsoleWindow
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Returns the HWND of your console window.
  Returns NULL if there is no console.
why_use: >-
  Used to hide/show the console window (ShowWindow), move it, or simply check whether a console exists.
related: [AllocConsole, AttachConsole, FreeConsole]
pitfalls:
  - "Under Windows Terminal / ConPTY the returned HWND may be a pseudoconsole handle, not the real visible window — window operations like ShowWindow have no visible effect."
  - "NULL is not an error — it just means there is no console."
keywords: [console, HWND, console window, hide console]
last_updated: "2026-12-31"
---

## Prototype

```c
HWND GetConsoleWindow(void);
```

## Parameters

No parameters.

## Terms

| Term | Explanation |
|---|---|
| `HWND` | Handle to a window — a number referring to the window, not the window itself |
| `NULL` | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

The console window's `HWND`, or `NULL` if there is no console.

## Example

```c
HWND hwnd = GetConsoleWindow();
if (hwnd) ShowWindow(hwnd, SW_HIDE);  /* hide console */
```

## Malicious usage

**Attacker view** — Malware may open a console with AllocConsole and hide it with GetConsoleWindow + ShowWindow(SW_HIDE) — the shell runs in the background where the user cannot see it.

**Defender view** — Console processes (cmd/powershell) running with no visible window.

Defense — monitor the process tree and parent-child relationships, and alert on shells with no window.
