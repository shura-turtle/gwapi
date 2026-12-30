---
title: "Malicious Techniques"
description: "The APIs themselves aren't bad — malware uses the same APIs as debuggers, antivirus software, and Task Manager. This guide explains the techniques so you can recognise and defend against them."
---

**The APIs themselves aren't bad.** Malware uses the very same APIs that debuggers, antivirus software, and Task Manager use. The difference is **who uses them, on which process, and in what sequence**. This guide explains the techniques **so you can recognise them and defend against them** — read it with a defender's eyes.

At the bottom of each API page there's a section called **"How attackers use it"** — which technique that API is used in, and how to detect it, is covered there in detail.

## Technique → API → Detection table

| Technique | MITRE | API chain used | How to detect it |
|---|---|---|---|
| DLL Injection | T1055.001 | OpenProcess → VirtualAllocEx → WriteProcessMemory → CreateRemoteThread | Sysmon 8 (CreateRemoteThread), 10 (ProcessAccess), 7 (ImageLoad) |
| Process Hollowing | T1055.012 | CreateProcessW (suspended) → NtUnmapViewOfSection → WriteProcessMemory → SetThreadContext → ResumeThread | Sysmon 1, 10; the image in memory not matching the file on disk |
| APC Injection | T1055.004 | OpenThread → QueueUserAPC / NtQueueApcThread | Sysmon 8 often doesn't show it; ETW Threat Intelligence |
| Thread Execution Hijacking | T1055.003 | SuspendThread → GetThreadContext → SetThreadContext → ResumeThread | Sysmon 10; a strange thread start address |
| Credential Dumping (LSASS) | T1003.001 | OpenProcess (lsass) → ReadProcessMemory / DuplicateHandle | Sysmon 10, GrantedAccess 0x1010/0x1410; Credential Guard |
| Token Impersonation | T1134.001 | OpenProcessToken → DuplicateTokenEx → ImpersonateLoggedOnUser / CreateProcessWithTokenW | Event 4624 logon type, 4672; Sysmon 1 |
| Privilege Escalation (SeDebug) | T1134 / T1068 | AdjustTokenPrivileges (SeDebugPrivilege) | Event 4673/4674; being able to open every process without being admin |
| DLL Sideloading / Search-Order Hijack | T1574.002 / .001 | LoadLibraryW / LdrLoadDll (relative path) | Sysmon 7, a DLL loading from the program folder / Temp |
| Persistence — Registry Run Key | T1547.001 | RegSetValueExW (HKCU\\...\\Run) | Sysmon 12/13; checking with Autoruns |
| Persistence — Windows Service | T1543.003 | OpenSCManagerW → CreateServiceW / ChangeServiceConfigW | Event 7045, 4697; Sysmon 1 (services.exe child) |
| Ransomware Encryption | T1486 | FindFirstFileW → ReadFile → BCryptEncrypt → WriteFile → MoveFileExW | Lots of Sysmon 11; file extensions changing; shadow copy deletion T1490 |
| C2 (Command & Control) | T1071.001 / .004 | WSAStartup → socket → connect → send/recv; WinHTTP/WinINet | Sysmon 3, 22 (DNS); a regular beacon interval; proxy logs |
| Keylogging / Input Capture | T1056.001 | SetWindowsHookExW (WH_KEYBOARD_LL) / GetAsyncKeyState | Sysmon 7 (hook DLL); EDR hook detection |
| Anti-Debugging / Sandbox Evasion | T1622 / T1497.003 | IsDebuggerPresent, CheckRemoteDebuggerPresent, Sleep, GetTickCount64 | Not moving in an analysis environment; timing checks |
| Named Pipe C2 / Lateral Movement | T1071 / T1021.002 | CreateNamedPipeW / CallNamedPipeW (PsExec style) | Sysmon 17/18 (Pipe Created/Connected); Event 5145 |
| BYOVD (using a weak driver) | T1068 | CreateServiceW (driver) → DeviceIoControl | Sysmon 6 (DriverLoad), driver hash blocklist; HVCI |
| Process / System Discovery | T1057 / T1082 | CreateToolhelp32Snapshot, EnumProcesses, NtQuerySystemInformation | Sysmon 1; discovery commands piling up |
| Timestomping | T1070.006 | SetFileInformationByHandle / SetFileAttributesW | Sysmon 2 (FileCreateTime changed) |
| Section-based Injection | T1055 | NtCreateSection → NtMapViewOfSection (remote) | Sysmon 10; ETW-TI MapView signal |
| Direct NT Syscalls (evading EDR) | T1106 | NtAllocateVirtualMemory, NtWriteVirtualMemory, NtCreateThreadEx | Skipping user-mode hooks; caught with ETW-TI / kernel callbacks |

## Key signals for defenders

| Signal | What it tells you |
|---|---|
| Sysmon 10 (ProcessAccess) | Someone opened a handle to another process — look at the GrantedAccess value (0x1F1FFF = asked for everything, very suspicious) |
| Sysmon 8 (CreateRemoteThread) | A new thread was opened inside another process — the clearest sign of injection |
| Sysmon 1 (ProcessCreate) | A strange parent-child relationship (for example Word → cmd → powershell) is suspicious |
| Sysmon 7 (ImageLoad) | If a DLL loads from Temp / AppData / the program folder, it could be sideloading |
| Sysmon 12/13 (Registry) | If a Run key or service key changes, it could be persistence |
| Event 7045 | A new service was created — check whether the name/file path looks strange |
| Sysmon 3 + 22 (Network/DNS) | Beaconing at a regular interval, DGA domains — signs of C2 |
| ETW Threat Intelligence | A kernel-level signal EDRs use — even direct syscalls are visible here |

## Things to know

- Using a single API doesn't make something malware — you have to look at the **chain**. For example, OpenProcess + VirtualAllocEx + WriteProcessMemory + CreateRemoteThread, four in a row, is exactly the DLL injection pattern.
- When you write your own program, ask only for the access you need — an EDR gets suspicious first about programs that ask for PROCESS_ALL_ACCESS.
- MITRE ATT&CK IDs are the worldwide name-numbers for techniques — T1055 means the Process Injection family.
- Use this knowledge to defend, and to check your own system.

## Related

[Process Access](/gwapi/en/guides/process-access/) · [OpenProcess](/gwapi/en/api/openprocess/) · [CreateRemoteThread](/gwapi/en/api/createremotethread/) · [Token / Privilege](/gwapi/en/guides/what-is-a-token/)
