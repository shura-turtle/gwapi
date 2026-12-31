---
title: "WTSEnumerateSessionsW Values"
api: "WTSEnumerateSessionsW"
slug_ref: "wtsenumeratesessionsw"
---

All the values used on this page are collected here — no need to look elsewhere.

## State — WTS_CONNECTSTATE_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `WTSActive` | `0` | A user is logged on and active |
| `WTSConnected` | `1` | A client is connected but not logged on yet |
| `WTSConnectQuery` | `2` | In the process of connecting |
| `WTSShadow` | `3` | Shadowing (watching/controlling) another session |
| `WTSDisconnected` | `4` | Disconnected, but the session still exists |
| `WTSIdle` | `5` | Waiting for a client |
| `WTSListen` | `6` | Listening for a new connection |
| `WTSReset` | `7` | The session is being reset |
| `WTSDown` | `8` | The session is down |
| `WTSInit` | `9` | The session is initializing |

## WTS_SESSION_INFOW fields

| Name | Hex | Meaning |
|---|---|---|
| `SessionId` | `DWORD` | Session number (0 = services) |
| `pWinStationName` | `LPWSTR` | WinStation name — for example Console, RDP-Tcp#0, Services |
| `State` | `WTS_CONNECTSTATE_CLASS` | The state value above |
| `WTS_CURRENT_SERVER_HANDLE` | `NULL` | The hServer value meaning this machine |
