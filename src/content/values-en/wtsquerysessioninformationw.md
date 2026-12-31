---
title: "WTSQuerySessionInformationW Values"
api: "WTSQuerySessionInformationW"
slug_ref: "wtsquerysessioninformationw"
---

All the values used on this page are collected here — no need to look elsewhere.

## WTSInfoClass — WTS_INFO_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `WTSInitialProgram` | `0` | Program run when the session started (text) |
| `WTSApplicationName` | `1` | Application name (text) |
| `WTSWorkingDirectory` | `2` | Working directory (text) |
| `WTSOEMId` | `3` | OEM ID (text) |
| `WTSSessionId` | `4` | Session ID (DWORD) |
| `WTSUserName` | `5` | Logged-on user name (text) — the most used one |
| `WTSWinStationName` | `6` | WinStation name (text) |
| `WTSDomainName` | `7` | The user's domain name (text) |
| `WTSConnectState` | `8` | State (WTS_CONNECTSTATE_CLASS) |
| `WTSClientBuildNumber` | `9` | RDP client build number (DWORD) |
| `WTSClientName` | `10` | RDP client machine name (text) |
| `WTSClientDirectory` | `11` | RDP client directory (text) |
| `WTSClientProductId` | `12` | Client product ID (WORD) |
| `WTSClientHardwareId` | `13` | Client hardware ID (DWORD) |
| `WTSClientAddress` | `14` | Client IP address (WTS_CLIENT_ADDRESS structure) |
| `WTSClientDisplay` | `15` | Client screen size (WTS_CLIENT_DISPLAY structure) |
| `WTSClientProtocolType` | `16` | Protocol — 0 console, 1 ICA, 2 RDP (USHORT) |
| `WTSIdleTime` | `17` | Idle time |
| `WTSLogonTime` | `18` | Logon time |
| `WTSIncomingBytes` | `19` | Incoming byte count |
| `WTSOutgoingBytes` | `20` | Outgoing byte count |
| `WTSIncomingFrames` | `21` | Incoming frame count |
| `WTSOutgoingFrames` | `22` | Outgoing frame count |
| `WTSClientInfo` | `23` | Full client information (WTSCLIENT structure) |
| `WTSSessionInfo` | `24` | Full session information (WTSINFO structure) |
| `WTSSessionInfoEx` | `25` | Extended session information (WTSINFOEX structure) |
| `WTSConfigInfo` | `26` | Configuration information (WTSCONFIGINFO structure) |
| `WTSValidationInfo` | `27` | Validation information |
| `WTSSessionAddressV4` | `28` | The session's IPv4 address |
| `WTSIsRemoteSession` | `29` | Whether it is a remote session (BOOL) |

## Special values

| Name | Hex | Meaning |
|---|---|---|
| `WTS_CURRENT_SESSION` | `0xFFFFFFFF (-1)` | Your own session |
| `WTS_CURRENT_SERVER_HANDLE` | `NULL` | This machine |
| `WTSConnectState အဖြေ` | `WTS_CONNECTSTATE_CLASS` | WTSActive=0, WTSConnected=1, WTSDisconnected=4 and so on — full list in the WTSEnumerateSessionsW Values |
