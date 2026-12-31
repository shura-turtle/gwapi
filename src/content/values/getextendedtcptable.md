---
title: "GetExtendedTcpTable တန်ဖိုးများ"
api: "GetExtendedTcpTable"
slug_ref: "getextendedtcptable"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## TableClass — TCP_TABLE_CLASS

| Name | Hex | Meaning |
|---|---|---|
| `TCP_TABLE_BASIC_LISTENER` | `0` | Listening ပဲ၊ PID မပါ (MIB_TCPROW) |
| `TCP_TABLE_BASIC_CONNECTIONS` | `1` | Connection ပဲ၊ PID မပါ |
| `TCP_TABLE_BASIC_ALL` | `2` | အကုန်၊ PID မပါ |
| `TCP_TABLE_OWNER_PID_LISTENER` | `3` | Listening ပဲ + PID — အသုံးများတယ် |
| `TCP_TABLE_OWNER_PID_CONNECTIONS` | `4` | Connection ပဲ + PID |
| `TCP_TABLE_OWNER_PID_ALL` | `5` | အကုန် + PID — netstat -ano ပုံစံ |
| `TCP_TABLE_OWNER_MODULE_LISTENER` | `6` | Listening + module အချက် (admin လိုတယ်) |
| `TCP_TABLE_OWNER_MODULE_CONNECTIONS` | `7` | Connection + module အချက် |
| `TCP_TABLE_OWNER_MODULE_ALL` | `8` | အကုန် + module အချက် |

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

## MIB_TCPROW_OWNER_PID field တွေ (IPv4)

| Name | Hex | Meaning |
|---|---|---|
| `dwNumEntries (table ထိပ်မှာ)` | `DWORD` | Row အရေအတွက် |
| `dwState` | `DWORD` | အပေါ်က အခြေအနေ တန်ဖိုး |
| `dwLocalAddr / dwLocalPort` | `DWORD` | Local IP နဲ့ port (port က ntohs နဲ့ ပြောင်း) |
| `dwRemoteAddr / dwRemotePort` | `DWORD` | တစ်ဖက် IP နဲ့ port |
| `dwOwningPid` | `DWORD` | ပိုင်ရှင် process ရဲ့ PID |
| `AF_INET / AF_INET6` | `2 / 23` | ulAf တန်ဖိုးတွေ |
| `ERROR_INSUFFICIENT_BUFFER` | `122` | Buffer မလောက်ဘူး — pdwSize မှာ လိုတဲ့ အရွယ် |
