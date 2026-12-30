---
title: "DisconnectNamedPipe တန်ဖိုးများ"
api: "DisconnectNamedPipe"
slug_ref: "disconnectnamedpipe"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwOpenMode — PIPE_ACCESS_* နဲ့ flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PIPE_ACCESS_INBOUND` | `0x00000001` | Client ကနေ server ဆီ data ဝင် (ဖတ်ပဲ) |
| `PIPE_ACCESS_OUTBOUND` | `0x00000002` | Server ကနေ client ဆီ data ထွက် (ရေးပဲ) |
| `PIPE_ACCESS_DUPLEX` | `0x00000003` | နှစ်ဖက်လုံး ဖတ်/ရေး |
| `FILE_FLAG_FIRST_PIPE_INSTANCE` | `0x00080000` | ပထမဆုံး instance ဖြစ်ရမယ် |
| `FILE_FLAG_WRITE_THROUGH` | `0x80000000` | Write-through mode |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | Async I/O |
| `WRITE_DAC` | `0x00040000` | ခွင့်ပြုစာရင်း ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | ပိုင်ရှင် ပြောင်းခွင့် |
| `ACCESS_SYSTEM_SECURITY` | `0x01000000` | SACL ဖတ်/ရေးခွင့် |

## dwPipeMode — PIPE_TYPE_* / PIPE_READMODE_* / PIPE_WAIT

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PIPE_TYPE_BYTE` | `0x00000000` | Byte စီးကြောင်း ပုံစံ |
| `PIPE_TYPE_MESSAGE` | `0x00000004` | Message ပုံစံ |
| `PIPE_READMODE_BYTE` | `0x00000000` | Byte ပုံစံနဲ့ ဖတ် |
| `PIPE_READMODE_MESSAGE` | `0x00000002` | Message ပုံစံနဲ့ ဖတ် |
| `PIPE_WAIT` | `0x00000000` | Data မရှိရင် စောင့် |
| `PIPE_NOWAIT` | `0x00000001` | မစောင့်ဘဲ ချက်ချင်း ပြန် |
| `PIPE_ACCEPT_REMOTE_CLIENTS` | `0x00000000` | Remote client လက်ခံ |
| `PIPE_REJECT_REMOTE_CLIENTS` | `0x00000008` | Remote client မလက်ခံနဲ့ (လုံခြုံရေး) |

## nMaxInstances တန်ဖိုး

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PIPE_UNLIMITED_INSTANCES` | `0xFF (255)` | Instance အကန့်အသတ်မရှိ (system ကန့်သတ်ချက်အထိ) |
