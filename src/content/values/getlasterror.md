---
title: "GetLastError တန်ဖိုးများ"
api: "GetLastError"
slug_ref: "getlasterror"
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
| `ERROR_SEEK_ON_DEVICE` | `0x0084` (132) | Device ပေါ်မှာ seek လုပ်လို့မရ |
| `ERROR_DIR_NOT_EMPTY` | `0x0091` (145) | Folder မလွတ်သေးဘူး (အထဲမှာ ဖိုင်ရှိတယ်) |
| `ERROR_BAD_PATHNAME` | `0x00A1` (161) | လမ်းကြောင်း မမှန်ဘူး |
| `ERROR_SIGNAL_PENDING` | `0x00A2` (162) | Signal စောင့်နေတုန်း |
| `ERROR_MAX_THRDS_REACHED` | `0x00A4` (164) | Thread အများဆုံး ရောက်သွားပြီ |
| `ERROR_LOCK_FAILED` | `0x00A7` (167) | Lock ချတာ ကျတယ် |
| `ERROR_BUSY` | `0x00AA` (170) | အလုပ်များနေတယ် |
| `ERROR_CANCEL_VIOLATION` | `0x00AD` (173) | Lock ဖျက်တာ ကျတယ် |
| `ERROR_INVALID_SEGMENT_NUMBER` | `0x00B4` (180) | Segment နံပါတ် မမှန်ဘူး |
| `ERROR_INVALID_ORDINAL` | `0x00B6` (182) | Ordinal မမှန်ဘူး |
| `ERROR_ALREADY_EXISTS` | `0x00B7` (183) | ရှိပြီးသား (key/file/object) |
| `ERROR_INVALID_FLAG_NUMBER` | `0x00BA` (186) | Flag မမှန်ဘူး |
| `ERROR_SEM_NOT_FOUND` | `0x00BB` (187) | Semaphore မတွေ့ဘူး |
| `ERROR_INVALID_MODULETYPE` | `0x00BE` (190) | Module အမျိုးအစား မမှန်ဘူး |
| `ERROR_INVALID_EXE_SIGNATURE` | `0x00BF` (191) | Exe signature မမှန်ဘူး |
| `ERROR_BAD_EXE_FORMAT` | `0x00C1` (193) | Exe format မမှန်ဘူး (32/64-bit မှားတာ စသည်) |
| `ERROR_ENVIRONMENT_NOT_FOUND` | `0x00CB` (203) | Environment variable မတွေ့ဘူး |
| `ERROR_FILENAME_EXCED_RANGE` | `0x00CE` (206) | ဖိုင်နာမည် ရှည်လွန်းတယ် |
| `ERROR_LOCKED` | `0x00D4` (212) | Lock ချထားတယ် |
| `ERROR_TOO_MANY_MODULES` | `0x00D6` (214) | DLL အများကြီး load ထားတယ် |
| `ERROR_EXE_MACHINE_TYPE_MISMATCH` | `0x00D8` (216) | Exe က တခြား CPU အမျိုးအစားအတွက် |
| `ERROR_EXE_CANNOT_MODIFY_SIGNED_BINARY` | `0x00D9` (217) | လက်မှတ်ထိုးထားတဲ့ exe ကို ပြင်လို့မရ |
| `ERROR_EXE_CANNOT_MODIFY_STRONG_SIGNED_BINARY` | `0x00DA` (218) | Strong-signed exe ကို ပြင်လို့မရ |
| `ERROR_FILE_TOO_LARGE` | `0x00DF` (223) | ဖိုင် ကြီးလွန်းတယ် |
| `ERROR_VIRUS_INFECTED` | `0x00E1` (225) | Virus တွေ့လို့ ပိတ်ထားတယ် |
| `ERROR_VIRUS_DELETED` | `0x00E2` (226) | Virus ပါတဲ့ ဖိုင်ကို ဖျက်လိုက်ပြီ |
| `ERROR_BAD_PIPE` | `0x00E6` (230) | Pipe အခြေအနေ မမှန်ဘူး |
| `ERROR_PIPE_BUSY` | `0x00E7` (231) | Pipe အလုပ်များနေတယ် |
| `ERROR_NO_DATA` | `0x00E8` (232) | Pipe ပိတ်သွားပြီ / data မရှိ |
| `ERROR_PIPE_NOT_CONNECTED` | `0x00E9` (233) | Pipe တစ်ဖက်က ဆက်မထားဘူး |
| `ERROR_MORE_DATA` | `0x00EA` (234) | Data ပိုရှိသေးတယ် — buffer ကြီးကြီး ပေးပြီး ထပ်ခေါ် |
| `ERROR_INVALID_EA_NAME` | `0x00FE` (254) | Extended attribute နာမည် မမှန်ဘူး |
| `ERROR_WAIT_TIMEOUT` | `0x0102` (258) | စောင့်တာ အချိန်ကုန်သွားပြီ |
| `ERROR_NO_MORE_ITEMS` | `0x0103` (259) | ပစ္စည်း မကျန်တော့ဘူး (စာရင်း ကုန်ပြီ) |
| `ERROR_CANNOT_COPY` | `0x0106` (262) | Copy လုပ်လို့မရ |
| `ERROR_DIRECTORY` | `0x0107` (263) | Directory နာမည် မမှန်ဘူး |
| `ERROR_DIRECTORY_NOT_SUPPORTED` | `0x010B` (267) | Directory ကို ဒီနေရာမှာ မရဘူး |
| `ERROR_EAS_NOT_SUPPORTED` | `0x011A` (282) | Extended attribute မရဘူး |
| `ERROR_NOT_OWNER` | `0x0120` (288) | ပိုင်ရှင် မဟုတ်ဘူး |
| `ERROR_TOO_MANY_POSTS` | `0x012A` (298) | Semaphore post များလွန်းတယ် |
| `ERROR_PARTIAL_COPY` | `0x012B` (299) | Memory တစ်စိတ်တစ်ပိုင်းပဲ ကူးရတယ် (ReadProcessMemory) |
| `ERROR_MR_MID_NOT_FOUND` | `0x013D` (317) | Message စာသား မတွေ့ဘူး |
| `ERROR_SCOPE_NOT_FOUND` | `0x013E` (318) | Scope မတွေ့ဘူး |
| `ERROR_INVALID_ADDRESS` | `0x01E7` (487) | Address မမှန်ဘူး (VirtualAlloc စသည်) |
| `ERROR_ARITHMETIC_OVERFLOW` | `0x0216` (534) | ကိန်းတွက်တာ ကျော်သွားပြီ |
| `ERROR_PIPE_CONNECTED` | `0x0217` (535) | Pipe တစ်ဖက်က ဆက်ပြီးသား |
| `ERROR_PIPE_LISTENING` | `0x0218` (536) | Pipe က စောင့်နေတုန်း |
| `ERROR_VERIFIER_STOP` | `0x0219` (537) | Application Verifier က ရပ်လိုက်တယ် |
| `ERROR_ABIOS_ERROR` | `0x021A` (538) | ABIOS error |
| `ERROR_WX86_WARNING` | `0x021B` (539) | WX86 သတိပေးချက် |
| `ERROR_WX86_ERROR` | `0x021C` (540) | WX86 error |
| `ERROR_TIMER_NOT_CANCELED` | `0x021D` (541) | Timer မဖျက်ရသေးဘူး |
| `ERROR_UNWIND` | `0x021E` (542) | Unwind exception |
| `ERROR_BAD_STACK` | `0x021F` (543) | Stack မမှန်ဘူး |
| `ERROR_INVALID_UNWIND_TARGET` | `0x0220` (544) | Unwind target မမှန်ဘူး |
| `ERROR_INVALID_PORT_ATTRIBUTES` | `0x0221` (545) | Port attribute မမှန်ဘူး |
| `ERROR_PORT_MESSAGE_TOO_LONG` | `0x0222` (546) | Port message ရှည်လွန်းတယ် |
| `ERROR_INVALID_QUOTA_LOWER` | `0x0223` (547) | Quota လျှော့တာ မမှန်ဘူး |
| `ERROR_DEVICE_ALREADY_ATTACHED` | `0x0224` (548) | Device တပ်ပြီးသား |
| `ERROR_INSTRUCTION_MISALIGNMENT` | `0x0225` (549) | Instruction alignment မမှန်ဘူး |
| `ERROR_PROFILING_NOT_STARTED` | `0x0226` (550) | Profiling မစရသေးဘူး |
| `ERROR_PROFILING_NOT_STOPPED` | `0x0227` (551) | Profiling မရပ်ရသေးဘူး |
| `ERROR_COULD_NOT_INTERPRET` | `0x0228` (552) | ACL ကို နားမလည်ဘူး |
| `ERROR_PROFILING_AT_LIMIT` | `0x0229` (553) | Profiling object အများဆုံး ရောက်ပြီ |
| `ERROR_CANT_WAIT` | `0x022A` (554) | စောင့်လို့မရဘူး |
| `ERROR_CANT_TERMINATE_SELF` | `0x022B` (555) | ကိုယ့်ကိုယ်ကို terminate လုပ်လို့မရ |
| `ERROR_UNEXPECTED_MM_CREATE_ERR` | `0x022C` (556) | Memory manager error |
| `ERROR_UNEXPECTED_MM_MAP_ERROR` | `0x022D` (557) | Memory map error |
| `ERROR_UNEXPECTED_MM_EXTEND_ERR` | `0x022E` (558) | Memory extend error |
| `ERROR_BAD_FUNCTION_TABLE` | `0x022F` (559) | Function table မမှန်ဘူး |
| `ERROR_NO_GUID_TRANSLATION` | `0x0230` (560) | GUID ပြောင်းလို့မရ |
| `ERROR_INVALID_LDT_SIZE` | `0x0231` (561) | LDT အရွယ် မမှန်ဘူး |
| `ERROR_NOACCESS` | `0x03E6` (998) | Memory ကို ထိခွင့်မရ (access violation အကြောင်း) |
| `ERROR_NO_TOKEN` | `0x03F0` (1008) | Token မရှိဘူး |
| `ERROR_SERVICE_REQUEST_TIMEOUT` | `0x041D` (1053) | Service က အချိန်မီ မဖြေဘူး |
| `ERROR_SERVICE_ALREADY_RUNNING` | `0x0420` (1056) | Service run နေပြီးသား |
| `ERROR_SERVICE_DISABLED` | `0x0422` (1058) | Service ပိတ်ထားတယ် |
| `ERROR_SERVICE_DOES_NOT_EXIST` | `0x0424` (1060) | Service မရှိဘူး |
| `ERROR_SERVICE_NOT_ACTIVE` | `0x0426` (1062) | Service မစရသေးဘူး |
| `ERROR_SERVICE_SPECIFIC_ERROR` | `0x042A` (1066) | Service ကိုယ်ပိုင် error |
| `ERROR_SERVICE_MARKED_FOR_DELETE` | `0x0430` (1072) | Service ကို ဖျက်ဖို့ မှတ်ထားပြီ |
| `ERROR_SERVICE_EXISTS` | `0x0431` (1073) | Service ရှိပြီးသား |
| `ERROR_SERVICE_DEPENDENCY_DELETED` | `0x0433` (1075) | မှီခိုတဲ့ service ဖျက်ခံရပြီ |
| `ERROR_SERVICE_NEVER_STARTED` | `0x0435` (1077) | Service တစ်ခါမှ မစဖူးဘူး |
| `ERROR_DLL_INIT_FAILED` | `0x045A` (1114) | DLL စတင်တာ ကျတယ် (DllMain က FALSE ပြန်တယ်) |
| `ERROR_DLL_NOT_FOUND` | `0x0485` (1157) | မှီခို DLL မတွေ့ဘူး |
| `ERROR_CANCELLED` | `0x04C7` (1223) | User က ပယ်ဖျက်လိုက်တယ် |
| `ERROR_NETWORK_UNREACHABLE` | `0x04CF` (1231) | Network ကို မရောက်ဘူး |
| `ERROR_NOT_ALL_ASSIGNED` | `0x0514` (1300) | Privilege အကုန် မရဘူး (AdjustTokenPrivileges) |
| `ERROR_PRIVILEGE_NOT_HELD` | `0x0522` (1314) | လိုတဲ့ privilege မရှိဘူး |
| `ERROR_LOGON_FAILURE` | `0x052E` (1326) | Logon ကျတယ် (နာမည်/password မှား) |
| `ERROR_ACCOUNT_DISABLED` | `0x0533` (1331) | Account ပိတ်ထားတယ် |
| `ERROR_NONE_MAPPED` | `0x0534` (1332) | နာမည်နဲ့ SID တွဲလို့မရ |
| `ERROR_BAD_IMPERSONATION_LEVEL` | `0x0542` (1346) | Impersonation အဆင့် မမှန်ဘူး |
| `ERROR_CANT_OPEN_ANONYMOUS` | `0x0543` (1347) | Anonymous token ဖွင့်လို့မရ |
| `ERROR_NO_SUCH_DOMAIN` | `0x054B` (1355) | Domain မရှိဘူး |
| `ERROR_LOGON_TYPE_NOT_GRANTED` | `0x0569` (1385) | ဒီ logon အမျိုးအစား ခွင့်မပြုဘူး |
| `ERROR_NO_SYSTEM_RESOURCES` | `0x05AA` (1450) | System resource ကုန်သွားပြီ |
| `ERROR_PAGEFILE_QUOTA` | `0x05AF` (1455) | Pagefile quota ကျော်သွားပြီ |
| `ERROR_TIMEOUT` | `0x05B4` (1460) | အချိန်ကုန်သွားပြီ |
| `RPC_S_SERVER_UNAVAILABLE` | `0x06BA` (1722) | RPC server မရဘူး |
| `ERROR_ACCOUNT_LOCKED_OUT` | `0x0775` (1909) | Account lock ကျသွားပြီ |
| `ERROR_BAD_USERNAME` | `0x089A` (2202) | User နာမည် မမှန်ဘူး |
| `ERROR_NOT_CONNECTED` | `0x08CA` (2250) | Network ဆက်မထားဘူး |
| `ERROR_OPEN_FILES` | `0x0961` (2401) | ဖိုင် ဖွင့်ထားတုန်း ရှိတယ် |
| `ERROR_ACTIVE_CONNECTIONS` | `0x0962` (2402) | ဆက်သွယ်မှု ရှိနေတုန်း |
| `ERROR_DEVICE_IN_USE` | `0x0964` (2404) | Device သုံးနေတုန်း |

Error code စုစုပေါင်း ထောင်ချီ ရှိတယ်။ ဒီမှာ အဖြစ်အများဆုံးတွေပဲ စုထားတာ။ မပါတဲ့ code ဆိုရင် `FormatMessageW` နဲ့ စာသားပြောင်းဖတ်လို့ရတယ်။ `GetLastError()` ကို API ကျပြီးတာနဲ့ ချက်ချင်း ခေါ်ရတယ် — ကြားထဲ တခြား API ခေါ်မိရင် တန်ဖိုး ပြောင်းသွားနိုင်တယ်။
