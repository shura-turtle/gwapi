---
title: "What is a Driver / Kernel"
description: "Windows has two layers: user mode (Ring 3), where programs run, and kernel mode (Ring 0), where Windows itself runs. A driver is code that runs inside the kernel."
---

**Windows has two layers — user mode (Ring 3), where programs run, and kernel mode (Ring 0), where Windows itself runs. A driver is code that runs inside the kernel.**

## The building example

User mode is the people in the living rooms — each stays in their own room and can't enter anyone else's. The kernel is the building manager — it holds all the keys and can enter every room. A driver is the manager's assistant — it has all the keys too.

## Ring 0 vs Ring 3

| | User mode (Ring 3) | Kernel mode (Ring 0) |
|---|---|---|
| Who runs there | Programs (games, browsers) | The Windows kernel + drivers |
| Memory | Only its own process | Sees everything |
| Hardware | Can't touch it directly | Can touch it directly |
| If it crashes | Only that program closes | Blue screen (BSOD) — the whole machine goes down |

## What a syscall is

When a program wants to open a file, it can't do it itself — it has to ask the kernel. That request is called a **syscall**. It descends like this: CreateFileW → NtCreateFile → kernel. The kernel checks the request and only does it if it's allowed.

## Why drivers are needed

- To control hardware — GPU, network card, and disk drivers.
- So antivirus software can watch from inside the kernel.
- So anti-cheat software can protect a game.

## Things to know

- A bug in a driver causes a blue screen — that's why drivers need a Microsoft signature (they must be signed).
- When a program wants to talk to a driver, it uses DeviceIoControl.
- A bug that gets you into the kernel is the most dangerous kind — it gives control of the whole machine.

## Related APIs

[DeviceIoControl](/gwapi/en/api/deviceiocontrol/) · [What is a Process](/gwapi/en/guides/what-is-a-process/) · [Process Access](/gwapi/en/guides/process-access/)
