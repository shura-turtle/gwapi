---
title: "Process Access"
description: "This guide explains, one by one, the access rights you ask for in OpenProcess. If you're a beginner, read this before the API pages."
---

This guide explains, one by one, the access rights you ask for in [OpenProcess](/gwapi/en/api/openprocess/). If you're a beginner, read this before the API pages.

## First, the three basics

- **Process** — a program that is running. Each one has a PID number.
- **Handle** — a ticket-like thing Windows gives you for holding a process. Without a handle, you can't do anything to another process.
- **Access rights** — when you take the handle, you have to ask: "give me permission to do this." You can't do more than the permission you asked for.

## The access rights, one by one

| Access | Value | What it lets you do | API it's used with |
|---|---|---|---|
| PROCESS_QUERY_INFORMATION | 0x0400 | Ask for information about the process | NtQueryInformationProcess |
| PROCESS_QUERY_LIMITED_INFORMATION | 0x1000 | Ask for only a little information. You can often get this even for protected processes | QueryFullProcessImageNameW |
| PROCESS_VM_READ | 0x0010 | Read memory | ReadProcessMemory |
| PROCESS_VM_WRITE | 0x0020 | Write memory | WriteProcessMemory |
| PROCESS_VM_OPERATION | 0x0008 | Take/change memory space | VirtualAllocEx |
| PROCESS_CREATE_THREAD | 0x0002 | Open a new thread inside another process — the heart of injection | CreateRemoteThread |
| PROCESS_TERMINATE | 0x0001 | Force the process closed | TerminateProcess |
| PROCESS_DUP_HANDLE | 0x0040 | Copy another process's handles | DuplicateHandle |
| PROCESS_ALL_ACCESS | 0x1FFFFF | Ask for everything. The most likely to fail — don't ask if you don't need it | — |

## Why you get access denied

- Your program isn't running as admin, and the target is an admin / SYSTEM process
- The target is a **protected process** (for example, an antivirus or lsass) — even as admin you don't get it in full
- You asked for far more access than you need

> **Rule:** ask only for the access you need. If you only need to read, something like `PROCESS_VM_READ | PROCESS_QUERY_INFORMATION` is enough. That way you're more likely to succeed.

## Read the chain in order

[OpenProcess](/gwapi/en/api/openprocess/) → [NtQueryInformationProcess](/gwapi/en/api/ntqueryinformationprocess/) → [ReadProcessMemory](/gwapi/en/api/readprocessmemory/) / [WriteProcessMemory](/gwapi/en/api/writeprocessmemory/) → [VirtualAllocEx](/gwapi/en/api/virtualallocex/) → [CreateRemoteThread](/gwapi/en/api/createremotethread/)
