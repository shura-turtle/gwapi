---
title: "WTSQuerySessionInformationW တန်ဖိုးများ"
api: "WTSQuerySessionInformationW"
slug_ref: "wtsquerysessioninformationw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## WTSInfoClass — WTS_INFO_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `WTSInitialProgram` | `0` | Session စတင်တုန်းက run တဲ့ program (စာသား) |
| `WTSApplicationName` | `1` | Application နာမည် (စာသား) |
| `WTSWorkingDirectory` | `2` | Working directory (စာသား) |
| `WTSOEMId` | `3` | OEM ID (စာသား) |
| `WTSSessionId` | `4` | Session ID (DWORD) |
| `WTSUserName` | `5` | Logon ဝင်ထားတဲ့ user နာမည် (စာသား) — အသုံးအများဆုံး |
| `WTSWinStationName` | `6` | WinStation နာမည် (စာသား) |
| `WTSDomainName` | `7` | User ရဲ့ domain နာမည် (စာသား) |
| `WTSConnectState` | `8` | အခြေအနေ (WTS_CONNECTSTATE_CLASS) |
| `WTSClientBuildNumber` | `9` | RDP client build နံပါတ် (DWORD) |
| `WTSClientName` | `10` | RDP client စက်နာမည် (စာသား) |
| `WTSClientDirectory` | `11` | RDP client directory (စာသား) |
| `WTSClientProductId` | `12` | Client product ID (WORD) |
| `WTSClientHardwareId` | `13` | Client hardware ID (DWORD) |
| `WTSClientAddress` | `14` | Client IP လိပ်စာ (WTS_CLIENT_ADDRESS structure) |
| `WTSClientDisplay` | `15` | Client screen အရွယ် (WTS_CLIENT_DISPLAY structure) |
| `WTSClientProtocolType` | `16` | Protocol — 0 console, 1 ICA, 2 RDP (USHORT) |
| `WTSIdleTime` | `17` | Idle ဖြစ်နေတဲ့ အချိန် |
| `WTSLogonTime` | `18` | Logon ဝင်တဲ့ အချိန် |
| `WTSIncomingBytes` | `19` | ဝင်လာတဲ့ byte အရေအတွက် |
| `WTSOutgoingBytes` | `20` | ထွက်သွားတဲ့ byte အရေအတွက် |
| `WTSIncomingFrames` | `21` | ဝင်လာတဲ့ frame အရေအတွက် |
| `WTSOutgoingFrames` | `22` | ထွက်သွားတဲ့ frame အရေအတွက် |
| `WTSClientInfo` | `23` | Client အချက်အလက် အစုံ (WTSCLIENT structure) |
| `WTSSessionInfo` | `24` | Session အချက်အလက် အစုံ (WTSINFO structure) |
| `WTSSessionInfoEx` | `25` | Session အချက်အလက် အကျယ် (WTSINFOEX structure) |
| `WTSConfigInfo` | `26` | Config အချက်အလက် (WTSCONFIGINFO structure) |
| `WTSValidationInfo` | `27` | Validation အချက်အလက် |
| `WTSSessionAddressV4` | `28` | Session ရဲ့ IPv4 လိပ်စာ |
| `WTSIsRemoteSession` | `29` | Remote session ဟုတ်/မဟုတ် (BOOL) |

## အထူးတန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `WTS_CURRENT_SESSION` | `0xFFFFFFFF (-1)` | ကိုယ့် session |
| `WTS_CURRENT_SERVER_HANDLE` | `NULL` | ဒီစက် |
| `WTSConnectState အဖြေ` | `WTS_CONNECTSTATE_CLASS` | WTSActive=0, WTSConnected=1, WTSDisconnected=4 စသဖြင့် — WTSEnumerateSessionsW ရဲ့ Values မှာ အပြည့်အစုံ |
