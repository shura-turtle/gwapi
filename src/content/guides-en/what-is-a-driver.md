---
title: "What is a Driver / Kernel"
description: "User mode (Ring 3) runs programs, kernel mode (Ring 0) runs Windows. A driver runs in the kernel."
---

**Two layers: user mode (Ring 3) for programs, kernel mode (Ring 0) for Windows itself. A driver is code inside the kernel.**

| | User mode (Ring 3) | Kernel mode (Ring 0) |
|---|---|---|
| Who runs there | Programs | Kernel + drivers |
| Memory | Own process only | Sees everything |
| Hardware | No direct access | Direct access |
| Crash | Only that program | Blue screen (BSOD), whole machine |

## Syscall

A program can't open a file itself — it asks the kernel: a **syscall**. CreateFileW → NtCreateFile → kernel, which checks permission first.

## Why drivers

- Control hardware: GPU, network, disk.
- Antivirus watching from inside the kernel.
- Anti-cheat protecting a game.

- Driver bug = blue screen; drivers need a Microsoft signature.
- Talk to a driver with DeviceIoControl.
- A kernel bug is the most dangerous kind — full machine control.

## Related APIs

[DeviceIoControl](/gwapi/en/api/deviceiocontrol/) · [What is a Process](/gwapi/en/guides/what-is-a-process/) · [Process Access](/gwapi/en/guides/process-access/)
