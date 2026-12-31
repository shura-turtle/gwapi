---
title: "GetTcpTable တန်ဖိုးများ"
api: "GetTcpTable"
slug_ref: "gettcptable"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## dwState — MIB_TCP_STATE_*

| Name | Hex | Meaning |
|---|---|---|
| `MIB_TCP_STATE_CLOSED` | `1` | Connection မရှိဘူး |
| `MIB_TCP_STATE_LISTEN` | `2` | Connection အဝင် စောင့်နေတယ် (server port) |
| `MIB_TCP_STATE_SYN_SENT` | `3` | ချိတ်ဖို့ SYN ပို့ထားတယ် |
| `MIB_TCP_STATE_SYN_RCVD` | `4` | SYN ရပြီး အဖြေ စောင့်နေတယ် |
| `MIB_TCP_STATE_ESTAB` | `5` | ချိတ်ဆက်မှု ရပြီ — data ပို့နေတယ် |
| `MIB_TCP_STATE_FIN_WAIT1` | `6` | ပိတ်ဖို့ စတင်နေတယ် |
| `MIB_TCP_STATE_FIN_WAIT2` | `7` | တစ်ဖက်က ပိတ်တာ စောင့်နေတယ် |
| `MIB_TCP_STATE_CLOSE_WAIT` | `8` | တစ်ဖက်က ပိတ်ပြီ၊ ကိုယ့်ဘက် ပိတ်ဖို့ ကျန်တယ် |
| `MIB_TCP_STATE_CLOSING` | `9` | နှစ်ဖက်စလုံး ပိတ်နေတယ် |
| `MIB_TCP_STATE_LAST_ACK` | `10` | နောက်ဆုံး ACK စောင့်နေတယ် |
| `MIB_TCP_STATE_TIME_WAIT` | `11` | ပိတ်ပြီးနောက် ခဏ စောင့်နေတယ် |
| `MIB_TCP_STATE_DELETE_TCB` | `12` | Connection ကို ဖျက်တော့မယ် |

## MIB_TCPROW field တွေ

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Connection အရေအတွက် |
| `dwState` | `DWORD` | အပေါ်က အခြေအနေ တန်ဖိုး |
| `dwLocalAddr` | `DWORD` | Local IPv4 လိပ်စာ (network byte order) |
| `dwLocalPort` | `DWORD` | Local port — အောက် 2 byte, ntohs နဲ့ ပြောင်း |
| `dwRemoteAddr` | `DWORD` | တစ်ဖက် IPv4 လိပ်စာ |
| `dwRemotePort` | `DWORD` | တစ်ဖက် port — ntohs နဲ့ ပြောင်း |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer မလောက်ဘူး — pdwSize မှာ လိုတဲ့ အရွယ် |
