---
title: "SetLastError တန်ဖိုးများ"
api: "SetLastError"
slug_ref: "setlasterror"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## အသုံးများတဲ့ error code များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ERROR_SUCCESS` | `0x0000` (0) | အောင်မြင်တယ် / error မရှိ |
| `ERROR_INVALID_FUNCTION` | `0x0001` (1) | Function မမှန်ဘူး |
| `ERROR_FILE_NOT_FOUND` | `0x0002` (2) | ဖိုင် မတွေ့ဘူး |
| `ERROR_PATH_NOT_FOUND` | `0x0003` (3) | လမ်းကြောင်း မတွေ့ဘူး |
| `ERROR_TOO_MANY_OPEN_FILES` | `0x0004` (4) | ဖိုင် အများကြီး ဖွင့်ထားတယ် |
| `ERROR_ACCESS_DENIED` | `0x0005` (5) | ခွင့်မပြုဘူး — admin လိုတာ / protected ဖြစ်တာ |
| `ERROR_INVALID_HANDLE` | `0x0006` (6) | Handle မမှန်ဘူး (ပိတ်ပြီးသား ဖြစ်နိုင်တယ်) |
| `ERROR_NOT_ENOUGH_MEMORY` | `0x0008` (8) | Memory မလုံလောက်ဘူး |
| `ERROR_BAD_ENVIRONMENT` | `0x000A` (10) | Environment မမှန်ဘူး |
| `ERROR_BAD_FORMAT` | `0x000B` (11) | Format မမှန်ဘူး (exe ပျက်နေတာ စသည်) |
| `ERROR_INVALID_ACCESS` | `0x000C` (12) | Access မမှန်ဘူး |
| `ERROR_INVALID_DATA` | `0x000D` (13) | Data မမှန်ဘူး |
| `ERROR_OUTOFMEMORY` | `0x000E` (14) | Memory ကုန်သွားပြီ |
| `ERROR_INVALID_DRIVE` | `0x000F` (15) | Drive မမှန်ဘူး |
| `ERROR_NOT_SAME_DEVICE` | `0x0011` (17) | Device မတူဘူး (တခြား drive ကို move လုပ်တာ) |
| `ERROR_NO_MORE_FILES` | `0x0012` (18) | ဖိုင် မကျန်တော့ဘူး (စာရင်း ကုန်ပြီ) |
| `ERROR_WRITE_PROTECT` | `0x0013` (19) | Write-protect လုပ်ထားတယ် |
| `ERROR_NOT_READY` | `0x0015` (21) | Device အဆင်သင့် မဖြစ်သေးဘူး |
| `ERROR_CRC` | `0x0017` (23) | CRC စစ်တာ ကျတယ် (data ပျက်) |
| `ERROR_SEEK` | `0x0019` (25) | Seek လုပ်တာ ကျတယ် |
| `ERROR_WRITE_FAULT` | `0x001D` (29) | ရေးတာ ကျတယ် |
| `ERROR_READ_FAULT` | `0x001E` (30) | ဖတ်တာ ကျတယ် |
| `ERROR_GEN_FAILURE` | `0x001F` (31) | ယေဘုယျ ကျတယ် (device) |
| `ERROR_SHARING_VIOLATION` | `0x0020` (32) | တခြား program က ဖွင့်ထားလို့ ဖွင့်မရဘူး |
| `ERROR_LOCK_VIOLATION` | `0x0021` (33) | Lock ချထားတဲ့ နေရာကို သုံးဖို့ ကြိုးစားတယ် |
| `ERROR_SHARING_BUFFER_EXCEEDED` | `0x0024` (36) | Sharing buffer ကျော်သွားပြီ |
| `ERROR_HANDLE_EOF` | `0x0026` (38) | ဖိုင်အဆုံးကို ရောက်သွားပြီ |
| `ERROR_HANDLE_DISK_FULL` | `0x0027` (39) | Disk ပြည့်သွားပြီ |
| `ERROR_NOT_SUPPORTED` | `0x0032` (50) | ဒီ လုပ်ဆောင်ချက် မရဘူး |
| `ERROR_REM_NOT_LIST` | `0x0033` (51) | Remote computer မရဘူး |
| `ERROR_BAD_NETPATH` | `0x0035` (53) | Network လမ်းကြောင်း မတွေ့ဘူး |
| `ERROR_NETWORK_BUSY` | `0x0036` (54) | Network အလုပ်များနေတယ် |
| `ERROR_DEV_NOT_EXIST` | `0x0037` (55) | Network resource မရှိတော့ဘူး |
| `ERROR_UNEXP_NET_ERR` | `0x003B` (59) | Network error မမျှော်လင့်တာ |
| `ERROR_NETNAME_DELETED` | `0x0040` (64) | Network နာမည် ပျောက်သွားပြီ |
| `ERROR_NETWORK_ACCESS_DENIED` | `0x0041` (65) | Network ခွင့်မပြုဘူး |
| `ERROR_BAD_NET_NAME` | `0x0043` (67) | Network နာမည် မတွေ့ဘူး |
| `ERROR_FILE_EXISTS` | `0x0050` (80) | ဖိုင် ရှိပြီးသား |
| `ERROR_CANNOT_MAKE` | `0x0052` (82) | Directory/file လုပ်လို့မရဘူး |
| `ERROR_FAIL_I24` | `0x0053` (83) | Critical error ကိုင်တွယ်တာ ကျတယ် |
| `ERROR_OUT_OF_STRUCTURES` | `0x0054` (84) | Structure ကုန်သွားပြီ |
| `ERROR_ALREADY_ASSIGNED` | `0x0055` (85) | Drive letter သုံးပြီးသား |
| `ERROR_INVALID_PASSWORD` | `0x0056` (86) | Password မမှန်ဘူး |
| `ERROR_INVALID_PARAMETER` | `0x0057` (87) | Parameter မမှန်ဘူး — အဖြစ်အများဆုံး |
| `ERROR_NET_WRITE_FAULT` | `0x0058` (88) | Network ရေးတာ ကျတယ် |
| `ERROR_BROKEN_PIPE` | `0x006D` (109) | Pipe ကျိုးသွားပြီ (တစ်ဖက်က ပိတ်လိုက်ပြီ) |
| `ERROR_OPEN_FAILED` | `0x006E` (110) | ဖွင့်တာ ကျတယ် |
| `ERROR_BUFFER_OVERFLOW` | `0x006F` (111) | Buffer မလုံလောက်ဘူး / နာမည် ရှည်လွန်းတယ် |
| `ERROR_DISK_FULL` | `0x0070` (112) | Disk ပြည့်သွားပြီ |
| `ERROR_INVALID_TARGET_HANDLE` | `0x0072` (114) | Target handle မမှန်ဘူး |
| `ERROR_CALL_NOT_IMPLEMENTED` | `0x0078` (120) | ဒီ API က ဒီ system မှာ မပါဘူး |
| `ERROR_SEM_TIMEOUT` | `0x0079` (121) | Semaphore timeout |
| `ERROR_INSUFFICIENT_BUFFER` | `0x007A` (122) | Buffer မလုံလောက်ဘူး — လိုတဲ့ အရွယ်ကို ပြန်ပေးတတ်တယ် |
| `ERROR_INVALID_NAME` | `0x007B` (123) | နာမည် မမှန်ဘူး (မရတဲ့ စာလုံး ပါတယ်) |
| `ERROR_INVALID_LEVEL` | `0x007C` (124) | Level မမှန်ဘူး |
| `ERROR_MOD_NOT_FOUND` | `0x007E` (126) | DLL/module မတွေ့ဘူး |
| `ERROR_PROC_NOT_FOUND` | `0x007F` (127) | Function (export) မတွေ့ဘူး |
| `ERROR_WAIT_NO_CHILDREN` | `0x0080` (128) | စောင့်စရာ child process မရှိ |
| `ERROR_CHILD_NOT_COMPLETE` | `0x0081` (129) | Child မပြီးသေးဘူး |
| `ERROR_NEGATIVE_SEEK` | `0x0083` (131) | ဖိုင်အစကို ကျော်ပြီး seek လုပ်ဖို့ ကြိုးစားတယ် |
