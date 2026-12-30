---
title: "NtOpenProcess တန်ဖိုးများ"
api: "NtOpenProcess"
slug_ref: "ntopenprocess"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwDesiredAccess — PROCESS_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PROCESS_TERMINATE` | `0x0001` | TerminateProcess နဲ့ ဒီ process ကို အတင်းပိတ်ခွင့် |
| `PROCESS_CREATE_THREAD` | `0x0002` | ဒီ process ထဲမှာ thread အသစ် ဖန်တီးခွင့် (CreateRemoteThread) |
| `PROCESS_SET_SESSIONID` | `0x0004` | Session ID သတ်မှတ်ခွင့် (system အတွင်းသုံး၊ ပုံမှန် မလိုဘူး) |
| `PROCESS_VM_OPERATION` | `0x0008` | VirtualAllocEx / VirtualProtectEx နဲ့ သူ့ memory ကို ပြင်ဆင်ခွင့် |
| `PROCESS_VM_READ` | `0x0010` | ReadProcessMemory နဲ့ သူ့ memory ဖတ်ခွင့် |
| `PROCESS_VM_WRITE` | `0x0020` | WriteProcessMemory နဲ့ သူ့ memory ထဲ ရေးခွင့် |
| `PROCESS_DUP_HANDLE` | `0x0040` | DuplicateHandle နဲ့ သူ့ handle တွေကို ပွားယူခွင့် |
| `PROCESS_CREATE_PROCESS` | `0x0080` | ဒီ process ကို parent အဖြစ် သုံးပြီး process အသစ် ဖန်တီးခွင့် |
| `PROCESS_SET_QUOTA` | `0x0100` | Memory quota (ကန့်သတ်ချက်) သတ်မှတ်ခွင့် |
| `PROCESS_SET_INFORMATION` | `0x0200` | SetPriorityClass စတဲ့ process အချက်အလက် ပြင်ခွင့် |
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် အပြည့်အစုံ မေးခွင့် (token, PEB စသည်) |
| `PROCESS_SUSPEND_RESUME` | `0x0800` | Process တစ်ခုလုံးကို ရပ်/ပြန်စ (NtSuspendProcess / NtResumeProcess) ခွင့် |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့်။ QUERY_INFORMATION ထက် ရဖို့ ပိုလွယ်တယ် |
| `PROCESS_SET_LIMITED_INFORMATION` | `0x2000` | အချက်အလက် အချို့ ပြင်ခွင့် (priority boost စသည်) |
| `PROCESS_ALL_ACCESS` | `0x001FFFFF` | အပေါ်က အကုန် + standard rights + SYNCHRONIZE။ Windows XP/2003 ခေတ်က `0x001F0FFF` ဖြစ်ခဲ့တယ်။ မလိုရင် မတောင်းနဲ့ — ကျဖို့များပြီး antivirus သံသယဝင်တယ် |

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
