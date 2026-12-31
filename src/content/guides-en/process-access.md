---
title: "Process Access"
description: "OpenProcess access rights, one by one."
---

Access rights you ask for in [OpenProcess](/gwapi/en/api/openprocess/).

- **Process** — running program, has a PID.
- **Handle** — ticket for holding a process; without it you can do nothing to another process.
- **Access rights** — permissions requested with the handle; you can't exceed them.

| Access | Value | Allows | Used with |
|---|---|---|---|
| PROCESS_QUERY_INFORMATION | 0x0400 | Query process info | NtQueryInformationProcess |
| PROCESS_QUERY_LIMITED_INFORMATION | 0x1000 | Limited info; often works on protected processes | QueryFullProcessImageNameW |
| PROCESS_VM_READ | 0x0010 | Read memory | ReadProcessMemory |
| PROCESS_VM_WRITE | 0x0020 | Write memory | WriteProcessMemory |
| PROCESS_VM_OPERATION | 0x0008 | Allocate/change memory | VirtualAllocEx |
| PROCESS_CREATE_THREAD | 0x0002 | Thread in another process — core of injection | CreateRemoteThread |
| PROCESS_TERMINATE | 0x0001 | Force-close process | TerminateProcess |
| PROCESS_DUP_HANDLE | 0x0040 | Copy its handles | DuplicateHandle |
| PROCESS_ALL_ACCESS | 0x1FFFFF | Everything; most likely to fail | — |

## Access denied: why

- Not admin, target is admin/SYSTEM.
- Target is a **protected process** (antivirus, lsass) — even admin gets limited access.
- Asked for more than needed.

> **Rule:** ask only what you need. Read-only: `PROCESS_VM_READ | PROCESS_QUERY_INFORMATION`. Less asked = more likely to succeed.

## Chain

[OpenProcess](/gwapi/en/api/openprocess/) → [NtQueryInformationProcess](/gwapi/en/api/ntqueryinformationprocess/) → [ReadProcessMemory](/gwapi/en/api/readprocessmemory/) / [WriteProcessMemory](/gwapi/en/api/writeprocessmemory/) → [VirtualAllocEx](/gwapi/en/api/virtualallocex/) → [CreateRemoteThread](/gwapi/en/api/createremotethread/)
