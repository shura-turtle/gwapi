---
title: "StartServiceW Values"
api: "StartServiceW"
slug_ref: "startservicew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Access needed to start a service

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_START` | `0x0010` | You must have requested this access in OpenServiceW |

## dwStartType — how it starts (from the config)

| Name | Hex | Meaning |
|---|---|---|
| `SERVICE_BOOT_START` | `0x0 (0)` | Started by the boot loader (drivers only) |
| `SERVICE_SYSTEM_START` | `0x1 (1)` | Started when the kernel starts (drivers only) |
| `SERVICE_AUTO_START` | `0x2 (2)` | Starts automatically every time the machine boots |
| `SERVICE_DEMAND_START` | `0x3 (3)` | Started on demand / by hand (manual) |
| `SERVICE_DISABLED` | `0x4 (4)` | Disabled — cannot be started |
