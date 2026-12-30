---
title: "NtOpenThread တန်ဖိုးများ"
api: "NtOpenThread"
slug_ref: "ntopenthread"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — THREAD_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `THREAD_TERMINATE` | `0x0001` | TerminateThread နဲ့ ဒီ thread ကို အတင်းပိတ်ခွင့် |
| `THREAD_SUSPEND_RESUME` | `0x0002` | SuspendThread / ResumeThread နဲ့ ရပ်/ပြန်စခွင့် |
| `THREAD_GET_CONTEXT` | `0x0008` | GetThreadContext နဲ့ register တွေ (RIP, RSP စသည်) ဖတ်ခွင့် |
| `THREAD_SET_CONTEXT` | `0x0010` | SetThreadContext နဲ့ register တွေ ပြင်ခွင့် |
| `THREAD_SET_INFORMATION` | `0x0020` | Thread အချက်အလက် ပြင်ခွင့် (priority စသည်) |
| `THREAD_QUERY_INFORMATION` | `0x0040` | Thread အချက်အလက် အပြည့်အစုံ မေးခွင့် |
| `THREAD_SET_THREAD_TOKEN` | `0x0080` | Thread ကို impersonation token တပ်ပေးခွင့် |
| `THREAD_IMPERSONATE` | `0x0100` | ဒီ thread ရဲ့ token ကို သုံးပြီး သူ့အဖြစ် ဟန်ဆောင်ခွင့် (impersonate) |
| `THREAD_DIRECT_IMPERSONATION` | `0x0200` | Client thread ကို တိုက်ရိုက် impersonate ခွင့် (server သုံး) |
| `THREAD_SET_LIMITED_INFORMATION` | `0x0400` | အချက်အလက် အချို့ ပြင်ခွင့် |
| `THREAD_QUERY_LIMITED_INFORMATION` | `0x0800` | အချက်အလက် အချို့ မေးခွင့်။ QUERY_INFORMATION ထက် ရဖို့လွယ်တယ် |
| `THREAD_RESUME` | `0x1000` | Resume ပဲလုပ်ခွင့် (SDK အသစ်တွေမှာပါ) |
| `THREAD_ALL_ACCESS` | `0x001FFFFF` | အပေါ်က အကုန် + standard rights + SYNCHRONIZE။ မလိုရင် မတောင်းနဲ့ |

`0x0004` တန်ဖိုးက THREAD_* မှာ မရှိဘူး (ကျော်ထားတယ်) — အဲဒါ ပုံမှန်ပဲ။

## Standard rights — handle တိုင်းမှာပါတဲ့ အခြေခံ လုပ်ခွင့်များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DELETE` | `0x00010000` | ဒီ object ကို ဖျက်ခွင့် (process ဆိုရင် terminate လုပ်တာနဲ့ မတူဘူး၊ object ကိုယ်တိုင် ဖျက်တာ) |
| `READ_CONTROL` | `0x00020000` | Security descriptor (ဘယ်သူ ဘာလုပ်ခွင့်ရှိလဲ စာရင်း) ကို ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | DACL (ဘယ်သူ ဘာလုပ်ခွင့်ရှိလဲ) ကို ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | Object ပိုင်ရှင်ကို ပြောင်းခွင့် |
| `SYNCHRONIZE` | `0x00100000` | WaitForSingleObject နဲ့ ဒီ handle ပြီးဆုံးတဲ့အထိ စောင့်ခွင့် |
| `STANDARD_RIGHTS_REQUIRED` | `0x000F0000` | DELETE \| READ_CONTROL \| WRITE_DAC \| WRITE_OWNER ပေါင်းထားတာ |
| `STANDARD_RIGHTS_ALL` | `0x001F0000` | Standard rights အကုန် (SYNCHRONIZE အပါအဝင်) |
| `ACCESS_SYSTEM_SECURITY` | `0x01000000` | SACL (audit စာရင်း) ကို ဖတ်/ရေးခွင့်။ SeSecurityPrivilege လိုတယ် |
| `MAXIMUM_ALLOWED` | `0x02000000` | Windows က ပေးနိုင်သမျှ အများဆုံး access ကို တောင်းတာ |
| `GENERIC_READ` | `0x80000000` | ယေဘုယျ ဖတ်ခွင့် (object အမျိုးအစားအလိုက် အဓိပ္ပာယ် ပြောင်းတယ်) |
| `GENERIC_WRITE` | `0x40000000` | ယေဘုယျ ရေးခွင့် |
| `GENERIC_EXECUTE` | `0x20000000` | ယေဘုယျ run/execute ခွင့် |
| `GENERIC_ALL` | `0x10000000` | ယေဘုယျ လုပ်ခွင့် အကုန် |

Flag တွေကို `|` (bitwise OR) နဲ့ တွဲတောင်းရတယ်။ ဥပမာ `PROCESS_VM_READ | PROCESS_QUERY_INFORMATION` = `0x0010 | 0x0400` = `0x0410`။

## OBJECT_ATTRIBUTES.Attributes — Nt* API တွေမှာ သုံးတဲ့ flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | Child process က ဒီ handle ကို ဆက်ခံခွင့်ရတယ် |
| `OBJ_PERMANENT` | `0x00000010` | Handle အကုန်ပိတ်လည်း object မပျက်ဘူး (driver သုံး) |
| `OBJ_EXCLUSIVE` | `0x00000020` | ဒီ object ကို တစ်ယောက်တည်းပဲ ဖွင့်ခွင့်ရတယ် |
| `OBJ_CASE_INSENSITIVE` | `0x00000040` | နာမည်ရှာတဲ့အခါ အကြီး/အသေး စာလုံး မခွဲဘူး |
| `OBJ_OPENIF` | `0x00000080` | Object ရှိပြီးသားဆို အဲဒါပဲ ဖွင့်ပေး (အသစ်မလုပ်နဲ့) |
| `OBJ_OPENLINK` | `0x00000100` | Symbolic link ဆိုရင် link ကိုယ်တိုင်ကို ဖွင့် (ညွှန်တဲ့နေရာ မဟုတ်) |
| `OBJ_KERNEL_HANDLE` | `0x00000200` | Handle က kernel mode အတွက်ပဲ (user program က သုံးလို့မရ) |
| `OBJ_FORCE_ACCESS_CHECK` | `0x00000400` | Kernel mode က ဖွင့်လည်း access စစ်ဆေးမှုကို အတင်းလုပ်ခိုင်း |
| `OBJ_IGNORE_IMPERSONATED_DEVICEMAP` | `0x00000800` | Impersonate လုပ်ထားလည်း device map ကို လျစ်လျူရှု |
| `OBJ_DONT_REPARSE` | `0x00001000` | Reparse point (link) ကို လိုက်မသွားနဲ့ |
| `OBJ_VALID_ATTRIBUTES` | `0x00001FF2` | အပေါ်က flag အကုန် ပေါင်းထားတဲ့ mask |
