---
title: "What is a Process"
description: "A process is a program that is running. Open Notepad and a process comes into being; open it twice and you get two processes."
---

**A process is a program that is running.** Open Notepad and a process comes into being. Open it twice and you get two processes — living copies that came from the same file.

## Think of it this way

Like a book and the person reading it — the program file is the book, and the process is the person who has opened that book and is reading it. Two people can read the same book, and each person's notes are their own.

## The key points

| Item | Meaning |
|---|---|
| Program (.exe) | A file on disk, not moving yet |
| Process | Running, with its own memory |
| PID | The process's number (for example, 4820) |
| Handle | The ticket for holding another process |

## Things to know

- Each process has its own memory — it can't directly touch another process's memory. To touch it, you first take a ticket with OpenProcess.
- When a process closes, Windows cleans up all of its memory and handles.
- What you see in Task Manager is just the list of processes.

## Related APIs

[CreateProcessW](/gwapi/en/api/createprocessw/) · [OpenProcess](/gwapi/en/api/openprocess/) · [GetCurrentProcessId](/gwapi/en/api/getcurrentprocessid/) · [TerminateProcess](/gwapi/en/api/terminateprocess/)
