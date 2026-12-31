---
title: "Malicious Techniques"
description: "Malware uses the same APIs as debuggers and antivirus. Techniques, API chains, detection."
---

**APIs aren't bad.** Malware uses the same APIs as debuggers, antivirus, Task Manager. Difference: **who, on which process, in what sequence**. Read with defender's eyes. Each API page ends with **"How attackers use it"** + detection.

## Technique → API → Detection table

| Technique | MITRE | API chain used | How to detect it |
|---|---|---|---|
| DLL Injection | T1055.001 | OpenProcess → VirtualAllocEx → WriteProcessMemory → CreateRemoteThread | Sysmon 8 (CreateRemoteThread), 10 (ProcessAccess), 7 (ImageLoad) |
| Process Hollowing | T1055.012 | CreateProcessW (suspended) → NtUnmapViewOfSection → WriteProcessMemory → SetThreadContext → ResumeThread | Sysmon 1, 10; memory image ≠ disk file |
| APC Injection | T1055.004 | OpenThread → QueueUserAPC / NtQueueApcThread | Often no Sysmon 8; ETW Threat Intelligence |
| Thread Execution Hijacking | T1055.003 | SuspendThread → GetThreadContext → SetThreadContext → ResumeThread | Sysmon 10; a strange thread start address |
| Credential Dumping (LSASS) | T1003.001 | OpenProcess (lsass) → ReadProcessMemory / DuplicateHandle | Sysmon 10, GrantedAccess 0x1010/0x1410; Credential Guard |
| Token Impersonation | T1134.001 | OpenProcessToken → DuplicateTokenEx → ImpersonateLoggedOnUser / CreateProcessWithTokenW | Event 4624, 4672; Sysmon 1 |
| Privilege Escalation (SeDebug) | T1134 / T1068 | AdjustTokenPrivileges (SeDebugPrivilege) | Event 4673/4674; opens every process without admin |
| DLL Sideloading / Search-Order Hijack | T1574.002 / .001 | LoadLibraryW / LdrLoadDll (relative path) | Sysmon 7; DLL from program folder / Temp |
| Persistence — Registry Run Key | T1547.001 | RegSetValueExW (HKCU\\...\\Run) | Sysmon 12/13; checking with Autoruns |
| Persistence — Windows Service | T1543.003 | OpenSCManagerW → CreateServiceW / ChangeServiceConfigW | Event 7045, 4697; Sysmon 1 (services.exe child) |
| Ransomware Encryption | T1486 | FindFirstFileW → ReadFile → BCryptEncrypt → WriteFile → MoveFileExW | Many Sysmon 11; extensions changing; shadow-copy deletion T1490 |
| C2 (Command & Control) | T1071.001 / .004 | WSAStartup → socket → connect → send/recv; WinHTTP/WinINet | Sysmon 3, 22 (DNS); regular beacon; proxy logs |
| Keylogging / Input Capture | T1056.001 | SetWindowsHookExW (WH_KEYBOARD_LL) / GetAsyncKeyState | Sysmon 7 (hook DLL); EDR hook detection |
| Anti-Debugging / Sandbox Evasion | T1622 / T1497.003 | IsDebuggerPresent, CheckRemoteDebuggerPresent, Sleep, GetTickCount64 | Inert in analysis env; timing checks |
| Named Pipe C2 / Lateral Movement | T1071 / T1021.002 | CreateNamedPipeW / CallNamedPipeW (PsExec style) | Sysmon 17/18 (Pipe Created/Connected); Event 5145 |
| BYOVD (using a weak driver) | T1068 | CreateServiceW (driver) → DeviceIoControl | Sysmon 6 (DriverLoad), driver hash blocklist; HVCI |
| Process / System Discovery | T1057 / T1082 | CreateToolhelp32Snapshot, EnumProcesses, NtQuerySystemInformation | Sysmon 1; discovery commands piling up |
| Timestomping | T1070.006 | SetFileInformationByHandle / SetFileAttributesW | Sysmon 2 (FileCreateTime changed) |
| Section-based Injection | T1055 | NtCreateSection → NtMapViewOfSection (remote) | Sysmon 10; ETW-TI MapView signal |
| Callback Execution (Enum* APIs) | T1055 | EnumDesktopsW / EnumWindows / EnumFontsW — the API calls the callback pointer | No dedicated Sysmon event; EDR API monitoring, callback pointing into executable memory |
| Direct NT Syscalls (evading EDR) | T1106 | NtAllocateVirtualMemory, NtWriteVirtualMemory, NtCreateThreadEx | Bypasses user-mode hooks; ETW-TI / kernel callbacks catch it |

## Key signals for defenders

| Signal | What it tells you |
|---|---|
| Sysmon 10 (ProcessAccess) | Handle opened to another process; check GrantedAccess (0x1F1FFF = everything, very suspicious) |
| Sysmon 8 (CreateRemoteThread) | Thread created in another process — clearest injection sign |
| Sysmon 1 (ProcessCreate) | Strange parent-child (Word → cmd → powershell) |
| Sysmon 7 (ImageLoad) | DLL from Temp / AppData / program folder = possible sideloading |
| Sysmon 12/13 (Registry) | Run/service key change = possible persistence |
| Event 7045 | New service; check name/path |
| Sysmon 3 + 22 (Network/DNS) | Regular beaconing, DGA domains = C2 signs |
| ETW Threat Intelligence | Kernel-level EDR signal; direct syscalls visible |

## Things to know

- One API ≠ malware; look at the **chain**. OpenProcess + VirtualAllocEx + WriteProcessMemory + CreateRemoteThread = DLL injection.
- Ask only needed access; EDRs flag PROCESS_ALL_ACCESS first.
- MITRE ATT&CK IDs name techniques worldwide; T1055 = Process Injection.
- Use for defense and checking your own system.

## Related

[Process Access](/gwapi/en/guides/process-access/) · [OpenProcess](/gwapi/en/api/openprocess/) · [CreateRemoteThread](/gwapi/en/api/createremotethread/) · [Token / Privilege](/gwapi/en/guides/what-is-a-token/)
