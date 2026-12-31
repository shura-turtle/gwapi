---
title: "WinHttpResetAutoProxy Values"
api: "WinHttpResetAutoProxy"
slug_ref: "winhttpresetautoproxy"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — WINHTTP_RESET_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_RESET_STATE` | `0x00000001` | Reset auto-proxy state |
| `WINHTTP_RESET_SWPAD_CURRENT_NETWORK` | `0x00000002` | Reset WPAD for current network |
| `WINHTTP_RESET_SWPAD_ALL` | `0x00000004` | Reset all WPAD |
| `WINHTTP_RESET_SCRIPT_CACHE` | `0x00000008` | Clear PAC script cache |
| `WINHTTP_RESET_ALL` | `0x0000FFFF` | Reset everything |
| `WINHTTP_RESET_NOTIFY_NETWORK_CHANGED` | `0x00010000` | Notify network changed |
| `WINHTTP_RESET_OUT_OF_PROC` | `0x00020000` | Do it out-of-process |
| `WINHTTP_RESET_DISCARD_RESOLVERS` | `0x00040000` | Discard resolvers |
