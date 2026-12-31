---
title: "What is a Process"
description: "A process is a running program. Open Notepad twice, get two processes."
---

**A process is a running program.** Open Notepad twice = two processes, separate copies from the same file.

| Item | Meaning |
|---|---|
| Program (.exe) | File on disk, not running |
| Process | Running, own memory |
| PID | Process number, e.g. 4820 |
| Handle | Ticket for holding another process |

- Each process has its own memory; touching another's needs OpenProcess first.
- On exit, Windows frees its memory and handles.
- Task Manager lists processes.

## Related APIs

[CreateProcessW](/gwapi/en/api/createprocessw/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetCurrentProcessId](/gwapi/en/api/getcurrentprocessid/) · [TerminateProcess](/gwapi/en/api/terminateprocess/)
