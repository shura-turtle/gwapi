---
title: "GetVersionExW တန်ဖိုးများ"
api: "GetVersionExW"
slug_ref: "getversionexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwPlatformId — VER_PLATFORM_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VER_PLATFORM_WIN32s` | `0x0 (0)` | Win32s (Windows 3.1) |
| `VER_PLATFORM_WIN32_WINDOWS` | `0x1 (1)` | Windows 95/98/ME |
| `VER_PLATFORM_WIN32_NT` | `0x2 (2)` | Windows NT/2000/XP/Vista/7/8/10/11 |

## wProductType — VER_NT_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VER_NT_WORKSTATION` | `0x1 (1)` | Workstation (ပုံမှန် Windows) |
| `VER_NT_DOMAIN_CONTROLLER` | `0x2 (2)` | Domain controller |
| `VER_NT_SERVER` | `0x3 (3)` | Server |

## wSuiteMask — VER_SUITE_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VER_SUITE_SMALLBUSINESS` | `0x00000001` | Small Business |
| `VER_SUITE_ENTERPRISE` | `0x00000002` | Enterprise |
| `VER_SUITE_BACKOFFICE` | `0x00000004` | BackOffice |
| `VER_SUITE_COMMUNICATIONS` | `0x00000008` | Communications |
| `VER_SUITE_TERMINAL` | `0x00000010` | Terminal Services |
| `VER_SUITE_SMALLBUSINESS_RESTRICTED` | `0x00000020` | Small Business Restricted |
| `VER_SUITE_EMBEDDEDNT` | `0x00000040` | Embedded NT |
| `VER_SUITE_DATACENTER` | `0x00000080` | Datacenter |
| `VER_SUITE_SINGLEUSERTS` | `0x00000100` | Single user TS |
| `VER_SUITE_PERSONAL` | `0x00000200` | Personal (Home) |
| `VER_SUITE_BLADE` | `0x00000400` | Blade (Web) |
| `VER_SUITE_EMBEDDED_RESTRICTED` | `0x00000800` | Embedded Restricted |
| `VER_SUITE_SECURITY_APPLIANCE` | `0x00001000` | Security Appliance |
| `VER_SUITE_STORAGE_SERVER` | `0x00002000` | Storage Server |
| `VER_SUITE_COMPUTE_SERVER` | `0x00004000` | Compute Server |
| `VER_SUITE_WH_SERVER` | `0x00008000` | Home Server |
| `VER_SUITE_MULTIUSERTS` | `0x00020000` | Multi-user TS |
