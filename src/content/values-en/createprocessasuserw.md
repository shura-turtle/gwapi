---
title: "CreateProcessAsUserW values"
api: "CreateProcessAsUserW"
slug_ref: "createprocessasuserw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwCreationFlags — all CREATE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `DEBUG_PROCESS` | `0x00000001` | Debug the child (including its children) |
| `DEBUG_ONLY_THIS_PROCESS` | `0x00000002` | Debug only this one child |
| `CREATE_SUSPENDED` | `0x00000004` | Starts with the main thread stopped — it runs only after ResumeThread |
| `DETACHED_PROCESS` | `0x00000008` | Do not inherit the parent's console |
| `CREATE_NEW_CONSOLE` | `0x00000010` | Open a new console window |
| `NORMAL_PRIORITY_CLASS` | `0x00000020` | Normal priority |
| `IDLE_PRIORITY_CLASS` | `0x00000040` | Lowest priority — runs only when the machine is idle |
| `HIGH_PRIORITY_CLASS` | `0x00000080` | High priority |
| `REALTIME_PRIORITY_CLASS` | `0x00000100` | Highest priority — can slow the machine down, be careful |
| `CREATE_NEW_PROCESS_GROUP` | `0x00000200` | New process group (separate Ctrl+C signal) |
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | The environment block is Unicode (UTF-16) |
| `CREATE_SEPARATE_WOW_VDM` | `0x00000800` | Separate VDM for 16-bit programs (legacy) |
| `CREATE_SHARED_WOW_VDM` | `0x00001000` | 16-bit programs share a VDM (legacy) |
| `CREATE_FORCEDOS` | `0x00002000` | Force it to run as a DOS program (legacy) |
| `BELOW_NORMAL_PRIORITY_CLASS` | `0x00004000` | Priority slightly below normal |
| `ABOVE_NORMAL_PRIORITY_CLASS` | `0x00008000` | Priority slightly above normal |
| `INHERIT_PARENT_AFFINITY` | `0x00010000` | Inherit the parent's CPU affinity (which CPU cores to use) |
| `INHERIT_CALLER_PRIORITY` | `0x00020000` | Inherit the calling process's priority |
| `CREATE_PROTECTED_PROCESS` | `0x00040000` | Run as a protected process (media/system use) |
| `EXTENDED_STARTUPINFO_PRESENT` | `0x00080000` | STARTUPINFOEX is used (has an attribute list) |
| `PROCESS_MODE_BACKGROUND_BEGIN` | `0x00100000` | Background mode begins (lowered priority) |
| `PROCESS_MODE_BACKGROUND_END` | `0x00200000` | Background mode ends |
| `CREATE_SECURE_PROCESS` | `0x00400000` | Secure process (VSM enclave use) |
| `CREATE_BREAKAWAY_FROM_JOB` | `0x01000000` | Break away from the parent's job object |
| `CREATE_PRESERVE_CODE_AUTHZ_LEVEL` | `0x02000000` | Keep the code authorization level |
| `CREATE_DEFAULT_ERROR_MODE` | `0x04000000` | Show error dialogs as usual |
| `CREATE_NO_WINDOW` | `0x08000000` | Do not show a console window (background run) |
| `PROFILE_USER` | `0x10000000` | User-mode profiling (legacy) |
| `PROFILE_KERNEL` | `0x20000000` | Kernel-mode profiling (legacy) |
| `PROFILE_SERVER` | `0x40000000` | Server profiling (legacy) |
| `CREATE_IGNORE_SYSTEM_DEFAULT` | `0x80000000` | Ignore the system default mitigation policy |

Choose only one priority class; it can be combined with the other flags using `|`. For example, `CREATE_SUSPENDED | CREATE_NEW_CONSOLE` = `0x14`.

## STARTUPINFOW.dwFlags — STARTF_* flags

| Name | Hex | Meaning |
|---|---|---|
| `STARTF_USESHOWWINDOW` | `0x00000001` | Use the wShowWindow field (SW_* value) |
| `STARTF_USESIZE` | `0x00000002` | Use dwXSize / dwYSize |
| `STARTF_USEPOSITION` | `0x00000004` | Use the dwX / dwY position |
| `STARTF_USECOUNTCHARS` | `0x00000008` | Use the console size (character count) |
| `STARTF_USEFILLATTRIBUTE` | `0x00000010` | Use the console text/background colors |
| `STARTF_RUNFULLSCREEN` | `0x00000020` | Run fullscreen (x86 legacy) |
| `STARTF_FORCEONFEEDBACK` | `0x00000040` | Show the cursor in "working" form for 2 seconds |
| `STARTF_FORCEOFFFEEDBACK` | `0x00000080` | Do not show cursor feedback |
| `STARTF_USESTDHANDLES` | `0x00000100` | Use the hStdInput/Output/Error fields (for redirection) |
| `STARTF_USEHOTKEY` | `0x00000200` | Use the hotkey in hStdInput |
| `STARTF_TITLEISLINKNAME` | `0x00000800` | lpTitle is a shortcut (.lnk) name |
| `STARTF_TITLEISAPPID` | `0x00001000` | lpTitle is an AppUserModelID |
| `STARTF_PREVENTPINNING` | `0x00002000` | Do not allow pinning to the taskbar |
| `STARTF_UNTRUSTEDSOURCE` | `0x00008000` | The command line comes from an untrusted source |

## STARTUPINFOW.wShowWindow — SW_* values (only with STARTF_USESHOWWINDOW)

| Name | Hex | Meaning |
|---|---|---|
| `SW_HIDE` | `0x0` | Hide the window |
| `SW_SHOWNORMAL / SW_NORMAL` | `0x1` | Show normally |
| `SW_SHOWMINIMIZED` | `0x2` | Show minimized |
| `SW_SHOWMAXIMIZED / SW_MAXIMIZE` | `0x3` | Show maximized |
| `SW_SHOWNOACTIVATE` | `0x4` | Show, but do not take focus |
| `SW_SHOW` | `0x5` | Show (at its current size) |
| `SW_MINIMIZE` | `0x6` | Minimize |
| `SW_SHOWMINNOACTIVE` | `0x7` | Show minimized, do not take focus |
| `SW_SHOWNA` | `0x8` | Show as-is, do not take focus |
| `SW_RESTORE` | `0x9` | Restore the original size/position |
| `SW_SHOWDEFAULT` | `0xA` | Show as the parent specified |
| `SW_FORCEMINIMIZE` | `0xB` | Force minimize (for a window belonging to another thread) |
