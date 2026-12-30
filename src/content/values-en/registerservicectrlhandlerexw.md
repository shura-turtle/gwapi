---
title: "RegisterServiceCtrlHandlerExW values"
api: "RegisterServiceCtrlHandlerExW"
slug_ref: "registerservicectrlhandlerexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwControl values the handler receives — all SERVICE_CONTROL_*

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_CONTROL_STOP` | `0x1 (1)` | Told to stop |
| `SERVICE_CONTROL_PAUSE` | `0x2 (2)` | Told to pause |
| `SERVICE_CONTROL_CONTINUE` | `0x3 (3)` | Told to resume |
| `SERVICE_CONTROL_INTERROGATE` | `0x4 (4)` | Told to report its status |
| `SERVICE_CONTROL_SHUTDOWN` | `0x5 (5)` | Notified that the machine is about to shut down |
| `SERVICE_CONTROL_PARAMCHANGE` | `0x6 (6)` | A parameter has changed |
| `SERVICE_CONTROL_NETBINDADD` | `0x7 (7)` | A new network binding was added |
| `SERVICE_CONTROL_NETBINDREMOVE` | `0x8 (8)` | A network binding was removed |
| `SERVICE_CONTROL_NETBINDENABLE` | `0x9 (9)` | A network binding was enabled |
| `SERVICE_CONTROL_NETBINDDISABLE` | `0xA (10)` | A network binding was disabled |
| `SERVICE_CONTROL_DEVICEEVENT` | `0xB (11)` | Device event |
| `SERVICE_CONTROL_HARDWAREPROFILECHANGE` | `0xC (12)` | Hardware profile changed |
| `SERVICE_CONTROL_POWEREVENT` | `0xD (13)` | Power event (sleep/wake) |
| `SERVICE_CONTROL_SESSIONCHANGE` | `0xE (14)` | Session changed (logon/logoff) |
| `SERVICE_CONTROL_PRESHUTDOWN` | `0xF (15)` | Advance notice before the machine shuts down |
| `SERVICE_CONTROL_TIMECHANGE` | `0x10 (16)` | System time changed |
| `SERVICE_CONTROL_TRIGGEREVENT` | `0x20 (32)` | Trigger event |
| `128 – 255` | `0x80 – 0xFF` | Your own user-defined control codes |
