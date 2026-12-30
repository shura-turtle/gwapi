---
title: "LdrGetProcedureAddress တန်ဖိုးများ"
api: "LdrGetProcedureAddress"
slug_ref: "ldrgetprocedureaddress"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Return value — NTSTATUS အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | အောင်မြင်တယ် |
| `STATUS_WAIT_0` | `0x00000000` | စောင့်တာ ပြီးပြီ |
| `STATUS_ABANDONED_WAIT_0` | `0x00000080` | Abandoned mutex |
| `STATUS_USER_APC` | `0x000000C0` | User APC |
| `STATUS_ALERTED` | `0x00000101` | Alert လုပ်ခံရတယ် |
| `STATUS_TIMEOUT` | `0x00000102` | အချိန်ကုန်ပြီ |
| `STATUS_PENDING` | `0x00000103` | လုပ်နေတုန်း |
| `STATUS_REPARSE` | `0x00000104` | Reparse |
| `STATUS_MORE_ENTRIES` | `0x00000105` | ထပ်ရှိသေးတယ် |
| `STATUS_NOT_ALL_ASSIGNED` | `0x00000106` | Privilege အကုန် မရ |
| `STATUS_SOME_NOT_MAPPED` | `0x00000107` | အချို့ map မရ |
| `STATUS_OPLOCK_BREAK_IN_PROGRESS` | `0x00000108` | Oplock break |
| `STATUS_VOLUME_MOUNTED` | `0x00000109` | Volume mount ပြီးပြီ |
| `STATUS_RXACT_COMMITTED` | `0x0000010A` | Transaction commit |
| `STATUS_NOTIFY_CLEANUP` | `0x0000010B` | Notify cleanup |
| `STATUS_NOTIFY_ENUM_DIR` | `0x0000010C` | Directory enum |
| `STATUS_NO_QUOTAS_FOR_ACCOUNT` | `0x0000010D` | Quota မရှိ |
| `STATUS_PRIMARY_TRANSPORT_CONNECT_FAILED` | `0x0000010E` | Transport connect ကျ |
| `STATUS_PAGE_FAULT_TRANSITION` | `0x00000110` | Page fault transition |
| `STATUS_PAGE_FAULT_DEMAND_ZERO` | `0x00000111` | Page fault demand zero |
| `STATUS_PAGE_FAULT_COPY_ON_WRITE` | `0x00000112` | Page fault copy-on-write |
| `STATUS_PAGE_FAULT_GUARD_PAGE` | `0x00000113` | Guard page fault |
| `STATUS_PAGE_FAULT_PAGING_FILE` | `0x00000114` | Paging file fault |
| `STATUS_CACHE_PAGE_LOCKED` | `0x00000115` | Cache page lock |
| `STATUS_CRASH_DUMP` | `0x00000116` | Crash dump |
| `STATUS_BUFFER_ALL_ZEROS` | `0x00000117` | Buffer အကုန် 0 |
| `STATUS_REPARSE_OBJECT` | `0x00000118` | Reparse object |
| `STATUS_RESOURCE_REQUIREMENTS_CHANGED` | `0x00000119` | Resource လိုအပ်ချက် ပြောင်းပြီ |
| `STATUS_TRANSLATION_COMPLETE` | `0x0000011A` | Translation ပြီးပြီ |
| `STATUS_NOTHING_TO_TERMINATE` | `0x0000011B` | Terminate စရာ မရှိ |
| `STATUS_PROCESS_NOT_IN_JOB` | `0x0000011C` | Job ထဲမှာ မရှိ |
| `STATUS_PROCESS_IN_JOB` | `0x0000011D` | Job ထဲမှာ ရှိတယ် |
| `STATUS_VOLSNAP_HIBERNATE_READY` | `0x0000011E` | Hibernate အဆင်သင့် |
| `STATUS_FSFILTER_OP_COMPLETED_SUCCESSFULLY` | `0x0000011F` | FS filter ပြီးပြီ |
| `STATUS_INTERRUPT_VECTOR_ALREADY_CONNECTED` | `0x00000120` | Interrupt vector ဆက်ပြီးသား |
| `STATUS_INTERRUPT_STILL_CONNECTED` | `0x00000121` | Interrupt ဆက်ထားတုန်း |
| `STATUS_WAIT_FOR_OPLOCK` | `0x00000122` | Oplock စောင့် |
| `STATUS_DBG_EXCEPTION_HANDLED` | `0x00010001` | Debug exception ကိုင်တွယ်ပြီးပြီ |
| `STATUS_DBG_CONTINUE` | `0x00010002` | Debug ဆက်သွား |
| `STATUS_OBJECT_NAME_EXISTS` | `0x40000000` | နာမည် ရှိပြီးသား |
| `STATUS_THREAD_WAS_SUSPENDED` | `0x40000001` | Thread ရပ်ထားခဲ့တယ် |
| `STATUS_WORKING_SET_LIMIT_RANGE` | `0x40000002` | Working set limit |
| `STATUS_IMAGE_NOT_AT_BASE` | `0x40000003` | Image base မှာ မရှိ |
| `STATUS_RXACT_STATE_CREATED` | `0x40000004` | Transaction state လုပ်ပြီးပြီ |
| `STATUS_SEGMENT_NOTIFICATION` | `0x40000005` | Segment notification |
| `STATUS_LOCAL_USER_SESSION_KEY` | `0x40000006` | Local user session key |
| `STATUS_BAD_CURRENT_DIRECTORY` | `0x40000007` | Current directory မမှန်ဘူး |
| `STATUS_SERIAL_MORE_WRITES` | `0x40000008` | Serial ထပ်ရေးစရာ ရှိတယ် |
| `STATUS_REGISTRY_RECOVERED` | `0x40000009` | Registry ပြန်ကောင်းပြီ |
| `STATUS_FT_READ_RECOVERY_FROM_BACKUP` | `0x4000000A` | Backup ကနေ ပြန်ဖတ် |
| `STATUS_FT_WRITE_RECOVERY` | `0x4000000B` | Write recovery |
| `STATUS_SERIAL_COUNTER_TIMEOUT` | `0x4000000C` | Serial counter timeout |
| `STATUS_NULL_LM_PASSWORD` | `0x4000000D` | LM password အလွတ် |
| `STATUS_IMAGE_MACHINE_TYPE_MISMATCH` | `0x4000000E` | Image CPU အမျိုးအစား မတူဘူး |
| `STATUS_RECEIVE_PARTIAL` | `0x4000000F` | တစ်စိတ်တစ်ပိုင်း ရတယ် |
| `STATUS_RECEIVE_EXPEDITED` | `0x40000010` | Expedited ရတယ် |
| `STATUS_RECEIVE_PARTIAL_EXPEDITED` | `0x40000011` | တစ်စိတ်တစ်ပိုင်း expedited |
| `STATUS_EVENT_DONE` | `0x40000012` | Event ပြီးပြီ |
| `STATUS_EVENT_PENDING` | `0x40000013` | Event စောင့်နေတုန်း |
| `STATUS_CHECKING_FILE_SYSTEM` | `0x40000014` | File system စစ်နေတုန်း |
| `STATUS_FATAL_APP_EXIT` | `0x40000015` | Program အတင်း ထွက်တယ် |
| `STATUS_PREDEFINED_HANDLE` | `0x40000016` | Predefined handle |
| `STATUS_WAS_UNLOCKED` | `0x40000017` | Unlock လုပ်ပြီးသား |
| `STATUS_SERVICE_NOTIFICATION` | `0x40000018` | Service notification |
| `STATUS_WAS_LOCKED` | `0x40000019` | Lock ချထားခဲ့တယ် |
| `STATUS_LOG_HARD_ERROR` | `0x4000001A` | Hard error log |
| `STATUS_ALREADY_WIN32` | `0x4000001B` | Win32 ဖြစ်ပြီးသား |
| `STATUS_WX86_UNSIMULATE` | `0x4000001C` | Wx86 unsimulate |
| `STATUS_WX86_CONTINUE` | `0x4000001D` | Wx86 ဆက်သွား |
| `STATUS_WX86_SINGLE_STEP` | `0x4000001E` | Wx86 single step |
| `STATUS_WX86_BREAKPOINT` | `0x4000001F` | Wx86 breakpoint |
| `STATUS_WX86_EXCEPTION_CONTINUE` | `0x40000020` | Wx86 exception ဆက်သွား |
| `STATUS_WX86_EXCEPTION_LASTCHANCE` | `0x40000021` | Wx86 last chance |
| `STATUS_WX86_EXCEPTION_CHAIN` | `0x40000022` | Wx86 exception chain |
| `STATUS_IMAGE_MACHINE_TYPE_MISMATCH_EXE` | `0x40000023` | Exe CPU မတူဘူး |
| `STATUS_NO_YIELD_PERFORMED` | `0x40000024` | Yield မလုပ်ဘူး |
| `STATUS_TIMER_RESUME_IGNORED` | `0x40000025` | Timer resume လျစ်လျူရှု |
| `STATUS_ARBITRATION_UNHANDLED` | `0x40000026` | Arbitration မကိုင်တွယ် |
| `STATUS_CARDBUS_NOT_SUPPORTED` | `0x40000027` | CardBus မရ |
| `STATUS_WX86_CREATEWX86TIB` | `0x40000028` | Wx86 TIB လုပ် |
| `STATUS_MP_PROCESSOR_MISMATCH` | `0x40000029` | Processor မတူဘူး |
| `STATUS_HIBERNATED` | `0x4000002A` | Hibernate လုပ်ထားတယ် |
| `STATUS_RESUME_HIBERNATION` | `0x4000002B` | Hibernate က ပြန်စ |
| `STATUS_FIRMWARE_UPDATED` | `0x4000002C` | Firmware update ပြီးပြီ |
| `STATUS_DRIVERS_LEAKING_LOCKED_PAGES` | `0x4000002D` | Driver က locked page ယိုတယ် |
| `STATUS_WAKE_SYSTEM` | `0x4000002E` | System နိုးလာတယ် |
| `STATUS_WAIT_1` | `0x4000002F` | Wait 1 |
| `STATUS_WAIT_2` | `0x40000030` | Wait 2 |
| `STATUS_WAIT_3` | `0x40000031` | Wait 3 |
| `STATUS_WAIT_63` | `0x4000006E` | Wait 63 |
| `STATUS_ABANDONED_WAIT_63` | `0x400000EE` | Abandoned wait 63 |
| `STATUS_KERNEL_APC` | `0x40000100` | Kernel APC |
| `STATUS_GUARD_PAGE_VIOLATION` | `0x80000001` | Guard page ထိတယ် |
| `STATUS_DATATYPE_MISALIGNMENT` | `0x80000002` | Alignment မမှန်ဘူး |
| `STATUS_BREAKPOINT` | `0x80000003` | Breakpoint |
| `STATUS_SINGLE_STEP` | `0x80000004` | Single step |
| `STATUS_BUFFER_OVERFLOW` | `0x80000005` | Buffer မလုံလောက် — လိုတဲ့ အရွယ် ပြန်ပေးတတ်တယ် |
| `STATUS_NO_MORE_FILES` | `0x80000006` | ဖိုင် မကျန်တော့ဘူး |
| `STATUS_WAKE_SYSTEM_DEBUGGER` | `0x80000007` | Debugger နိုးလာတယ် |
| `STATUS_HANDLES_CLOSED` | `0x8000000A` | Handle တွေ ပိတ်ပြီးပြီ |
| `STATUS_NO_INHERITANCE` | `0x8000000B` | ဆက်ခံခွင့် မရှိ |
| `STATUS_GUID_SUBSTITUTION_MADE` | `0x8000000C` | GUID အစားထိုးပြီးပြီ |
| `STATUS_PARTIAL_COPY` | `0x8000000D` | တစ်စိတ်တစ်ပိုင်းပဲ ကူးရတယ် |
| `STATUS_DEVICE_PAPER_EMPTY` | `0x8000000E` | စက္ကူ ကုန်ပြီ |
| `STATUS_DEVICE_POWERED_OFF` | `0x8000000F` | Device ပိတ်ထားတယ် |
| `STATUS_DEVICE_OFF_LINE` | `0x80000010` | Device offline |
| `STATUS_DEVICE_BUSY` | `0x80000011` | Device အလုပ်များနေတယ် |
| `STATUS_NO_MORE_EAS` | `0x80000012` | EA မကျန်တော့ဘူး |
| `STATUS_INVALID_EA_NAME` | `0x80000013` | EA နာမည် မမှန်ဘူး |
| `STATUS_EA_LIST_INCONSISTENT` | `0x80000014` | EA စာရင်း မညီဘူး |
| `STATUS_INVALID_EA_FLAG` | `0x80000015` | EA flag မမှန်ဘူး |
| `STATUS_VERIFY_REQUIRED` | `0x80000016` | Verify လိုတယ် |
| `STATUS_EXTRANEOUS_INFORMATION` | `0x80000017` | အပို အချက်အလက် |
| `STATUS_RXACT_COMMIT_NECESSARY` | `0x80000018` | Transaction commit လိုတယ် |
| `STATUS_NO_MORE_ENTRIES` | `0x8000001A` | ထပ် မရှိတော့ဘူး |
| `STATUS_FILEMARK_DETECTED` | `0x8000001B` | Filemark တွေ့တယ် |
| `STATUS_MEDIA_CHANGED` | `0x8000001C` | Media ပြောင်းသွားပြီ |
| `STATUS_BUS_RESET` | `0x8000001D` | Bus reset |
| `STATUS_END_OF_MEDIA` | `0x8000001E` | Media အဆုံး |
| `STATUS_BEGINNING_OF_MEDIA` | `0x8000001F` | Media အစ |
| `STATUS_MEDIA_CHECK` | `0x80000020` | Media စစ် |
| `STATUS_SETMARK_DETECTED` | `0x80000021` | Setmark တွေ့တယ် |
| `STATUS_NO_DATA_DETECTED` | `0x80000022` | Data မတွေ့ဘူး |
| `STATUS_REDIRECTOR_HAS_OPEN_HANDLES` | `0x80000023` | Redirector handle ဖွင့်ထားတုန်း |
| `STATUS_SERVER_HAS_OPEN_HANDLES` | `0x80000024` | Server handle ဖွင့်ထားတုန်း |
| `STATUS_ALREADY_DISCONNECTED` | `0x80000025` | ဆက်သွယ်မှု ပြတ်ပြီးသား |
| `STATUS_LONGJUMP` | `0x80000026` | Long jump |
| `STATUS_CLEANER_CARTRIDGE_INSTALLED` | `0x80000027` | Cleaner cartridge တပ်ထားတယ် |
| `STATUS_PLUGPLAY_QUERY_VETOED` | `0x80000028` | PlugPlay query ငြင်းခံရတယ် |
| `STATUS_UNWIND_CONSOLIDATE` | `0x80000029` | Unwind consolidate |
| `STATUS_REGISTRY_HIVE_RECOVERED` | `0x8000002A` | Registry hive ပြန်ကောင်းပြီ |
| `STATUS_DLL_MIGHT_BE_INSECURE` | `0x8000002B` | DLL မလုံခြုံနိုင်ဘူး |
| `STATUS_DLL_MIGHT_BE_INCOMPATIBLE` | `0x8000002C` | DLL မကိုက်ညီနိုင်ဘူး |
| `STATUS_DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | Debug exception မကိုင်တွယ် |
| `STATUS_CLUSTER_NODE_ALREADY_UP` | `0xC0130001` | Cluster node တက်ပြီးသား |
| `STATUS_UNSUCCESSFUL` | `0xC0000001` | မအောင်မြင်ဘူး (ယေဘုယျ) |
| `STATUS_NOT_IMPLEMENTED` | `0xC0000002` | မလုပ်ထားဘူး |
| `STATUS_INVALID_INFO_CLASS` | `0xC0000003` | Information class မမှန်ဘူး |
| `STATUS_INFO_LENGTH_MISMATCH` | `0xC0000004` | အရွယ် မကိုက်ဘူး |
| `STATUS_ACCESS_VIOLATION` | `0xC0000005` | Memory ထိခွင့်မရ |
| `STATUS_IN_PAGE_ERROR` | `0xC0000006` | Page ဖတ်တာ ကျ |
| `STATUS_PAGEFILE_QUOTA` | `0xC0000007` | Pagefile quota ကျော် |
| `STATUS_INVALID_HANDLE` | `0xC0000008` | Handle မမှန်ဘူး |
| `STATUS_BAD_INITIAL_STACK` | `0xC0000009` | Initial stack မမှန်ဘူး |
| `STATUS_BAD_INITIAL_PC` | `0xC000000A` | Initial PC မမှန်ဘူး |
| `STATUS_INVALID_CID` | `0xC000000B` | Client ID မမှန်ဘူး |
| `STATUS_TIMER_NOT_CANCELED` | `0xC000000C` | Timer မဖျက်ရသေး |
| `STATUS_INVALID_PARAMETER` | `0xC000000D` | Parameter မမှန်ဘူး |
| `STATUS_NO_SUCH_DEVICE` | `0xC000000E` | Device မရှိဘူး |
| `STATUS_NO_SUCH_FILE` | `0xC000000F` | ဖိုင် မရှိဘူး |
| `STATUS_INVALID_DEVICE_REQUEST` | `0xC0000010` | Device request မမှန်ဘူး |
| `STATUS_END_OF_FILE` | `0xC0000011` | ဖိုင်အဆုံး ရောက်ပြီ |
| `STATUS_WRONG_VOLUME` | `0xC0000012` | Volume မှားတယ် |
| `STATUS_NO_MEDIA_IN_DEVICE` | `0xC0000013` | Device ထဲ media မရှိ |
| `STATUS_UNRECOGNIZED_MEDIA` | `0xC0000014` | Media မသိဘူး |
| `STATUS_NONEXISTENT_SECTOR` | `0xC0000015` | Sector မရှိဘူး |
| `STATUS_MORE_PROCESSING_REQUIRED` | `0xC0000016` | ထပ်လုပ်ဖို့ လိုတယ် |
| `STATUS_NO_MEMORY` | `0xC0000017` | Memory မလုံလောက် |
| `STATUS_CONFLICTING_ADDRESSES` | `0xC0000018` | Address တိုက်နေတယ် |
| `STATUS_NOT_MAPPED_VIEW` | `0xC0000019` | Map လုပ်ထားတဲ့ view မဟုတ်ဘူး |
| `STATUS_UNABLE_TO_FREE_VM` | `0xC000001A` | VM လွှတ်လို့မရ |
| `STATUS_UNABLE_TO_DELETE_SECTION` | `0xC000001B` | Section ဖျက်လို့မရ |
| `STATUS_INVALID_SYSTEM_SERVICE` | `0xC000001C` | System service မမှန်ဘူး |
| `STATUS_ILLEGAL_INSTRUCTION` | `0xC000001D` | မမှန်တဲ့ instruction |
| `STATUS_INVALID_LOCK_SEQUENCE` | `0xC000001E` | Lock အစဉ် မမှန်ဘူး |
| `STATUS_INVALID_VIEW_SIZE` | `0xC000001F` | View အရွယ် မမှန်ဘူး |
| `STATUS_INVALID_FILE_FOR_SECTION` | `0xC0000020` | Section အတွက် ဖိုင် မမှန်ဘူး |
| `STATUS_ALREADY_COMMITTED` | `0xC0000021` | Commit လုပ်ပြီးသား |
| `STATUS_ACCESS_DENIED` | `0xC0000022` | ခွင့်မပြုဘူး |
| `STATUS_BUFFER_TOO_SMALL` | `0xC0000023` | Buffer သေးလွန်းတယ် |
| `STATUS_OBJECT_TYPE_MISMATCH` | `0xC0000024` | Object အမျိုးအစား မတူဘူး |
| `STATUS_NONCONTINUABLE_EXCEPTION` | `0xC0000025` | ဆက်သွားလို့မရတဲ့ exception |
| `STATUS_INVALID_DISPOSITION` | `0xC0000026` | Disposition မမှန်ဘူး |
| `STATUS_UNWIND` | `0xC0000027` | Unwind |
| `STATUS_BAD_STACK` | `0xC0000028` | Stack မမှန်ဘူး |
| `STATUS_INVALID_UNWIND_TARGET` | `0xC0000029` | Unwind target မမှန်ဘူး |
| `STATUS_NOT_LOCKED` | `0xC000002A` | Lock မချထားဘူး |
| `STATUS_PARITY_ERROR` | `0xC000002B` | Parity error |
| `STATUS_UNABLE_TO_DECOMMIT_VM` | `0xC000002C` | VM decommit လုပ်လို့မရ |
| `STATUS_NOT_COMMITTED` | `0xC000002D` | Commit မလုပ်ရသေး |
| `STATUS_INVALID_PORT_ATTRIBUTES` | `0xC000002E` | Port attribute မမှန်ဘူး |
| `STATUS_PORT_MESSAGE_TOO_LONG` | `0xC000002F` | Port message ရှည်လွန်းတယ် |
| `STATUS_INVALID_PARAMETER_MIX` | `0xC0000030` | Parameter ရောထားတာ မမှန်ဘူး |
| `STATUS_INVALID_QUOTA_LOWER` | `0xC0000031` | Quota လျှော့တာ မမှန်ဘူး |
| `STATUS_DISK_CORRUPT_ERROR` | `0xC0000032` | Disk ပျက်နေတယ် |
| `STATUS_OBJECT_NAME_INVALID` | `0xC0000033` | နာမည် မမှန်ဘူး |
| `STATUS_OBJECT_NAME_NOT_FOUND` | `0xC0000034` | နာမည် မတွေ့ဘူး |
| `STATUS_OBJECT_NAME_COLLISION` | `0xC0000035` | နာမည် တိုက်နေတယ် (ရှိပြီးသား) |
| `STATUS_PORT_DISCONNECTED` | `0xC0000037` | Port ဆက်သွယ်မှု ပြတ်ပြီ |
| `STATUS_DEVICE_ALREADY_ATTACHED` | `0xC0000038` | Device တပ်ပြီးသား |
| `STATUS_OBJECT_PATH_INVALID` | `0xC0000039` | လမ်းကြောင်း မမှန်ဘူး |
| `STATUS_OBJECT_PATH_NOT_FOUND` | `0xC000003A` | လမ်းကြောင်း မတွေ့ဘူး |
| `STATUS_OBJECT_PATH_SYNTAX_BAD` | `0xC000003B` | လမ်းကြောင်း syntax မမှန်ဘူး |
| `STATUS_DATA_OVERRUN` | `0xC000003C` | Data ကျော်သွားပြီ |
| `STATUS_DATA_LATE_ERROR` | `0xC000003D` | Data နောက်ကျတယ် |
| `STATUS_DATA_ERROR` | `0xC000003E` | Data error |
| `STATUS_CRC_ERROR` | `0xC000003F` | CRC error |
| `STATUS_SECTION_TOO_BIG` | `0xC0000040` | Section ကြီးလွန်းတယ် |
| `STATUS_PORT_CONNECTION_REFUSED` | `0xC0000041` | Port ငြင်းလိုက်တယ် |
| `STATUS_INVALID_PORT_HANDLE` | `0xC0000042` | Port handle မမှန်ဘူး |
| `STATUS_SHARING_VIOLATION` | `0xC0000043` | တခြားသူ ဖွင့်ထားလို့ ဖွင့်မရ |
| `STATUS_QUOTA_EXCEEDED` | `0xC0000044` | Quota ကျော်သွားပြီ |
| `STATUS_INVALID_PAGE_PROTECTION` | `0xC0000045` | Page protection မမှန်ဘူး |
| `STATUS_MUTANT_NOT_OWNED` | `0xC0000046` | Mutex ပိုင်ရှင် မဟုတ်ဘူး |
| `STATUS_SEMAPHORE_LIMIT_EXCEEDED` | `0xC0000047` | Semaphore limit ကျော် |
| `STATUS_PORT_ALREADY_SET` | `0xC0000048` | Port သတ်မှတ်ပြီးသား |
| `STATUS_SECTION_NOT_IMAGE` | `0xC0000049` | Section က image မဟုတ်ဘူး |
| `STATUS_SUSPEND_COUNT_EXCEEDED` | `0xC000004A` | Suspend အကြိမ် ကျော် |
| `STATUS_THREAD_IS_TERMINATING` | `0xC000004B` | Thread ပြီးတော့မယ် |
| `STATUS_BAD_WORKING_SET_LIMIT` | `0xC000004C` | Working set limit မမှန်ဘူး |
| `STATUS_INCOMPATIBLE_FILE_MAP` | `0xC000004D` | File map မကိုက်ဘူး |
| `STATUS_SECTION_PROTECTION` | `0xC000004E` | Section protection |
| `STATUS_EAS_NOT_SUPPORTED` | `0xC000004F` | EA မရဘူး |
| `STATUS_EA_TOO_LARGE` | `0xC0000050` | EA ကြီးလွန်းတယ် |
| `STATUS_NONEXISTENT_EA_ENTRY` | `0xC0000051` | EA မရှိဘူး |
| `STATUS_NO_EAS_ON_FILE` | `0xC0000052` | ဖိုင်မှာ EA မရှိ |
| `STATUS_EA_CORRUPT_ERROR` | `0xC0000053` | EA ပျက်နေတယ် |
| `STATUS_FILE_LOCK_CONFLICT` | `0xC0000054` | File lock တိုက်နေတယ် |
| `STATUS_LOCK_NOT_GRANTED` | `0xC0000055` | Lock မရဘူး |
| `STATUS_DELETE_PENDING` | `0xC0000056` | ဖျက်ဖို့ စောင့်နေတုန်း |
| `STATUS_CTL_FILE_NOT_SUPPORTED` | `0xC0000057` | CTL ဖိုင် မရဘူး |
| `STATUS_UNKNOWN_REVISION` | `0xC0000058` | Revision မသိဘူး |
| `STATUS_REVISION_MISMATCH` | `0xC0000059` | Revision မကိုက်ဘူး |
| `STATUS_INVALID_OWNER` | `0xC000005A` | ပိုင်ရှင် မမှန်ဘူး |
| `STATUS_INVALID_PRIMARY_GROUP` | `0xC000005B` | Primary group မမှန်ဘူး |
| `STATUS_NO_IMPERSONATION_TOKEN` | `0xC000005C` | Impersonation token မရှိ |
| `STATUS_CANT_DISABLE_MANDATORY` | `0xC000005D` | Mandatory ပိတ်လို့မရ |
| `STATUS_NO_LOGON_SERVERS` | `0xC000005E` | Logon server မရှိ |
| `STATUS_NO_SUCH_LOGON_SESSION` | `0xC000005F` | Logon session မရှိ |
| `STATUS_NO_SUCH_PRIVILEGE` | `0xC0000060` | Privilege မရှိ |
| `STATUS_PRIVILEGE_NOT_HELD` | `0xC0000061` | Privilege မရှိဘူး |
| `STATUS_INVALID_ACCOUNT_NAME` | `0xC0000062` | Account နာမည် မမှန်ဘူး |
| `STATUS_USER_EXISTS` | `0xC0000063` | User ရှိပြီးသား |
| `STATUS_NO_SUCH_USER` | `0xC0000064` | User မရှိ |
| `STATUS_GROUP_EXISTS` | `0xC0000065` | Group ရှိပြီးသား |
| `STATUS_NO_SUCH_GROUP` | `0xC0000066` | Group မရှိ |
| `STATUS_MEMBER_IN_GROUP` | `0xC0000067` | Group ထဲ ရှိပြီးသား |
| `STATUS_MEMBER_NOT_IN_GROUP` | `0xC0000068` | Group ထဲ မရှိ |
| `STATUS_LAST_ADMIN` | `0xC0000069` | နောက်ဆုံး admin |
| `STATUS_WRONG_PASSWORD` | `0xC000006A` | Password မှားတယ် |
| `STATUS_ILL_FORMED_PASSWORD` | `0xC000006B` | Password ပုံစံ မမှန်ဘူး |
| `STATUS_PASSWORD_RESTRICTION` | `0xC000006C` | Password ကန့်သတ်ချက် |
| `STATUS_LOGON_FAILURE` | `0xC000006D` | Logon ကျတယ် |
| `STATUS_ACCOUNT_RESTRICTION` | `0xC000006E` | Account ကန့်သတ်ချက် |
| `STATUS_INVALID_LOGON_HOURS` | `0xC000006F` | Logon အချိန် မမှန်ဘူး |
| `STATUS_INVALID_WORKSTATION` | `0xC0000070` | Workstation မမှန်ဘူး |
| `STATUS_PASSWORD_EXPIRED` | `0xC0000071` | Password သက်တမ်းကုန်ပြီ |
| `STATUS_ACCOUNT_DISABLED` | `0xC0000072` | Account ပိတ်ထားတယ် |
| `STATUS_NONE_MAPPED` | `0xC0000073` | တွဲလို့မရ |
| `STATUS_TOO_MANY_LUIDS_REQUESTED` | `0xC0000074` | LUID များလွန်းတယ် |
| `STATUS_LUIDS_EXHAUSTED` | `0xC0000075` | LUID ကုန်သွားပြီ |
| `STATUS_INVALID_SUB_AUTHORITY` | `0xC0000076` | Sub-authority မမှန်ဘူး |
| `STATUS_INVALID_ACL` | `0xC0000077` | ACL မမှန်ဘူး |
| `STATUS_INVALID_SID` | `0xC0000078` | SID မမှန်ဘူး |
| `STATUS_INVALID_SECURITY_DESCR` | `0xC0000079` | Security descriptor မမှန်ဘူး |
| `STATUS_PROCEDURE_NOT_FOUND` | `0xC000007A` | Function မတွေ့ဘူး |
| `STATUS_INVALID_IMAGE_FORMAT` | `0xC000007B` | Image format မမှန်ဘူး |
| `STATUS_NO_TOKEN` | `0xC000007C` | Token မရှိ |
| `STATUS_BAD_INHERITANCE_ACL` | `0xC000007D` | Inheritance ACL မမှန်ဘူး |
| `STATUS_RANGE_NOT_LOCKED` | `0xC000007E` | Range lock မချထားဘူး |
| `STATUS_DISK_FULL` | `0xC000007F` | Disk ပြည့်သွားပြီ |
| `STATUS_SERVER_DISABLED` | `0xC0000080` | Server ပိတ်ထားတယ် |
| `STATUS_SERVER_NOT_DISABLED` | `0xC0000081` | Server မပိတ်ထားဘူး |
| `STATUS_TOO_MANY_GUIDS_REQUESTED` | `0xC0000082` | GUID များလွန်းတယ် |
| `STATUS_GUIDS_EXHAUSTED` | `0xC0000083` | GUID ကုန်သွားပြီ |
| `STATUS_INVALID_ID_AUTHORITY` | `0xC0000084` | ID authority မမှန်ဘူး |
| `STATUS_AGENTS_EXHAUSTED` | `0xC0000085` | Agent ကုန်သွားပြီ |
| `STATUS_INVALID_VOLUME_LABEL` | `0xC0000086` | Volume label မမှန်ဘူး |
| `STATUS_SECTION_NOT_EXTENDED` | `0xC0000087` | Section မတိုးရသေး |
| `STATUS_NOT_MAPPED_DATA` | `0xC0000088` | Map လုပ်ထားတဲ့ data မဟုတ်ဘူး |
| `STATUS_RESOURCE_DATA_NOT_FOUND` | `0xC0000089` | Resource data မတွေ့ဘူး |
| `STATUS_RESOURCE_TYPE_NOT_FOUND` | `0xC000008A` | Resource အမျိုးအစား မတွေ့ဘူး |
| `STATUS_RESOURCE_NAME_NOT_FOUND` | `0xC000008B` | Resource နာမည် မတွေ့ဘူး |
| `STATUS_ARRAY_BOUNDS_EXCEEDED` | `0xC000008C` | Array ကျော်သွားပြီ |
| `STATUS_FLOAT_DENORMAL_OPERAND` | `0xC000008D` | Float denormal |
| `STATUS_FLOAT_DIVIDE_BY_ZERO` | `0xC000008E` | Float ကို 0 နဲ့ စား |
| `STATUS_FLOAT_INEXACT_RESULT` | `0xC000008F` | Float အဖြေ အတိအကျ မရ |
| `STATUS_FLOAT_INVALID_OPERATION` | `0xC0000090` | Float မမှန်တဲ့ လုပ်ဆောင်ချက် |
| `STATUS_FLOAT_OVERFLOW` | `0xC0000091` | Float overflow |
| `STATUS_FLOAT_STACK_CHECK` | `0xC0000092` | Float stack စစ် |
| `STATUS_FLOAT_UNDERFLOW` | `0xC0000093` | Float underflow |
| `STATUS_INTEGER_DIVIDE_BY_ZERO` | `0xC0000094` | Integer ကို 0 နဲ့ စား |
| `STATUS_INTEGER_OVERFLOW` | `0xC0000095` | Integer overflow |
| `STATUS_PRIVILEGED_INSTRUCTION` | `0xC0000096` | Privilege လိုတဲ့ instruction |
| `STATUS_TOO_MANY_PAGING_FILES` | `0xC0000097` | Paging file များလွန်းတယ် |
| `STATUS_FILE_INVALID` | `0xC0000098` | ဖိုင် မမှန်ဘူး |
| `STATUS_ALLOTTED_SPACE_EXCEEDED` | `0xC0000099` | နေရာ ကျော်သွားပြီ |
| `STATUS_INSUFFICIENT_RESOURCES` | `0xC000009A` | Resource မလုံလောက် |
| `STATUS_DFS_EXIT_PATH_FOUND` | `0xC000009B` | DFS exit path တွေ့တယ် |
| `STATUS_DEVICE_DATA_ERROR` | `0xC000009C` | Device data error |
| `STATUS_DEVICE_NOT_CONNECTED` | `0xC000009D` | Device မဆက်ထားဘူး |
| `STATUS_DEVICE_POWER_FAILURE` | `0xC000009E` | Device power ကျတယ် |
| `STATUS_FREE_VM_NOT_AT_BASE` | `0xC000009F` | Free VM base မှာ မရှိ |
| `STATUS_MEMORY_NOT_ALLOCATED` | `0xC00000A0` | Memory မခွဲရသေး |
| `STATUS_WORKING_SET_QUOTA` | `0xC00000A1` | Working set quota |
| `STATUS_MEDIA_WRITE_PROTECTED` | `0xC00000A2` | Media write-protect |
| `STATUS_DEVICE_NOT_READY` | `0xC00000A3` | Device အဆင်သင့် မဖြစ် |
| `STATUS_INVALID_GROUP_ATTRIBUTES` | `0xC00000A4` | Group attribute မမှန်ဘူး |
| `STATUS_BAD_IMPERSONATION_LEVEL` | `0xC00000A5` | Impersonation အဆင့် မမှန်ဘူး |
| `STATUS_CANT_OPEN_ANONYMOUS` | `0xC00000A6` | Anonymous ဖွင့်လို့မရ |
| `STATUS_BAD_VALIDATION_CLASS` | `0xC00000A7` | Validation class မမှန်ဘူး |
| `STATUS_BAD_TOKEN_TYPE` | `0xC00000A8` | Token အမျိုးအစား မမှန်ဘူး |
| `STATUS_BAD_MASTER_BOOT_RECORD` | `0xC00000A9` | MBR မမှန်ဘူး |
| `STATUS_INSTRUCTION_MISALIGNMENT` | `0xC00000AA` | Instruction alignment မမှန်ဘူး |
| `STATUS_INSTANCE_NOT_AVAILABLE` | `0xC00000AB` | Instance မရဘူး |
| `STATUS_PIPE_NOT_AVAILABLE` | `0xC00000AC` | Pipe မရဘူး |
| `STATUS_INVALID_PIPE_STATE` | `0xC00000AD` | Pipe အခြေအနေ မမှန်ဘူး |
| `STATUS_PIPE_BUSY` | `0xC00000AE` | Pipe အလုပ်များနေတယ် |
| `STATUS_ILLEGAL_FUNCTION` | `0xC00000AF` | မရတဲ့ function |
| `STATUS_PIPE_DISCONNECTED` | `0xC00000B0` | Pipe ဆက်သွယ်မှု ပြတ်ပြီ |
| `STATUS_PIPE_CLOSING` | `0xC00000B1` | Pipe ပိတ်နေတုန်း |
| `STATUS_PIPE_CONNECTED` | `0xC00000B2` | Pipe ဆက်ပြီးသား |
| `STATUS_PIPE_LISTENING` | `0xC00000B3` | Pipe စောင့်နေတုန်း |
| `STATUS_INVALID_READ_MODE` | `0xC00000B4` | ဖတ်ပုံ မမှန်ဘူး |
| `STATUS_IO_TIMEOUT` | `0xC00000B5` | I/O timeout |
| `STATUS_FILE_FORCED_CLOSED` | `0xC00000B6` | ဖိုင် အတင်း ပိတ်ခံရတယ် |
| `STATUS_PROFILING_NOT_STARTED` | `0xC00000B7` | Profiling မစရသေး |
| `STATUS_PROFILING_NOT_STOPPED` | `0xC00000B8` | Profiling မရပ်ရသေး |
| `STATUS_COULD_NOT_INTERPRET` | `0xC00000B9` | နားမလည်ဘူး |
| `STATUS_FILE_IS_A_DIRECTORY` | `0xC00000BA` | ဖိုင်က folder ဖြစ်နေတယ် |
| `STATUS_NOT_SUPPORTED` | `0xC00000BB` | မရဘူး |
| `STATUS_REMOTE_NOT_LISTENING` | `0xC00000BC` | Remote နားမထောင်ဘူး |
| `STATUS_DUPLICATE_NAME` | `0xC00000BD` | နာမည် ထပ်နေတယ် |
| `STATUS_BAD_NETWORK_PATH` | `0xC00000BE` | Network လမ်းကြောင်း မမှန်ဘူး |
| `STATUS_NETWORK_BUSY` | `0xC00000BF` | Network အလုပ်များနေတယ် |
| `STATUS_DEVICE_DOES_NOT_EXIST` | `0xC00000C0` | Device မရှိဘူး |
| `STATUS_TOO_MANY_COMMANDS` | `0xC00000C1` | Command များလွန်းတယ် |
| `STATUS_ADAPTER_HARDWARE_ERROR` | `0xC00000C2` | Adapter hardware error |
| `STATUS_INVALID_NETWORK_RESPONSE` | `0xC00000C3` | Network အဖြေ မမှန်ဘူး |
| `STATUS_UNEXPECTED_NETWORK_ERROR` | `0xC00000C4` | Network error မမျှော်လင့်တာ |
| `STATUS_BAD_REMOTE_ADAPTER` | `0xC00000C5` | Remote adapter မမှန်ဘူး |
| `STATUS_PRINT_QUEUE_FULL` | `0xC00000C6` | Print queue ပြည့်ပြီ |
| `STATUS_NO_SPOOL_SPACE` | `0xC00000C7` | Spool နေရာ မရှိ |
| `STATUS_PRINT_CANCELLED` | `0xC00000C8` | Print ပယ်ဖျက်ခံရတယ် |
| `STATUS_NETWORK_NAME_DELETED` | `0xC00000C9` | Network နာမည် ဖျက်ခံရပြီ |
| `STATUS_NETWORK_ACCESS_DENIED` | `0xC00000CA` | Network ခွင့်မပြုဘူး |
| `STATUS_BAD_DEVICE_TYPE` | `0xC00000CB` | Device အမျိုးအစား မမှန်ဘူး |
| `STATUS_BAD_NETWORK_NAME` | `0xC00000CC` | Network နာမည် မမှန်ဘူး |
| `STATUS_TOO_MANY_NAMES` | `0xC00000CD` | နာမည် များလွန်းတယ် |
| `STATUS_TOO_MANY_SESSIONS` | `0xC00000CE` | Session များလွန်းတယ် |
| `STATUS_SHARING_PAUSED` | `0xC00000CF` | Sharing ရပ်ထားတယ် |
| `STATUS_REQUEST_NOT_ACCEPTED` | `0xC00000D0` | Request လက်မခံဘူး |
| `STATUS_REDIRECTOR_PAUSED` | `0xC00000D1` | Redirector ရပ်ထားတယ် |
| `STATUS_NET_WRITE_FAULT` | `0xC00000D2` | Network ရေးတာ ကျ |
| `STATUS_PROFILING_AT_LIMIT` | `0xC00000D3` | Profiling limit ရောက်ပြီ |
| `STATUS_NOT_SAME_DEVICE` | `0xC00000D4` | Device မတူဘူး |
| `STATUS_FILE_RENAMED` | `0xC00000D5` | ဖိုင် နာမည်ပြောင်းပြီးပြီ |
| `STATUS_VIRTUAL_CIRCUIT_CLOSED` | `0xC00000D6` | Virtual circuit ပိတ်ပြီ |
| `STATUS_NO_SECURITY_ON_OBJECT` | `0xC00000D7` | Object မှာ security မရှိ |
| `STATUS_CANT_WAIT` | `0xC00000D8` | စောင့်လို့မရ |
| `STATUS_PIPE_EMPTY` | `0xC00000D9` | Pipe အလွတ် |
| `STATUS_CANT_ACCESS_DOMAIN_INFO` | `0xC00000DA` | Domain အချက်အလက် မရဘူး |
| `STATUS_CANT_TERMINATE_SELF` | `0xC00000DB` | ကိုယ့်ကိုယ်ကို terminate လုပ်လို့မရ |
| `STATUS_INVALID_SERVER_STATE` | `0xC00000DC` | Server အခြေအနေ မမှန်ဘူး |
| `STATUS_INVALID_DOMAIN_STATE` | `0xC00000DD` | Domain အခြေအနေ မမှန်ဘူး |
| `STATUS_INVALID_DOMAIN_ROLE` | `0xC00000DE` | Domain role မမှန်ဘူး |
| `STATUS_NO_SUCH_DOMAIN` | `0xC00000DF` | Domain မရှိဘူး |
| `STATUS_DOMAIN_EXISTS` | `0xC00000E0` | Domain ရှိပြီးသား |
| `STATUS_DOMAIN_LIMIT_EXCEEDED` | `0xC00000E1` | Domain limit ကျော် |
| `STATUS_OPLOCK_NOT_GRANTED` | `0xC00000E2` | Oplock မရဘူး |
| `STATUS_INVALID_OPLOCK_PROTOCOL` | `0xC00000E3` | Oplock protocol မမှန်ဘူး |
| `STATUS_INTERNAL_DB_CORRUPTION` | `0xC00000E4` | Internal DB ပျက်နေတယ် |
| `STATUS_INTERNAL_ERROR` | `0xC00000E5` | Internal error |
| `STATUS_GENERIC_NOT_MAPPED` | `0xC00000E6` | Generic map မရ |
| `STATUS_BAD_DESCRIPTOR_FORMAT` | `0xC00000E7` | Descriptor format မမှန်ဘူး |
| `STATUS_INVALID_USER_BUFFER` | `0xC00000E8` | User buffer မမှန်ဘူး |
| `STATUS_UNEXPECTED_IO_ERROR` | `0xC00000E9` | I/O error မမျှော်လင့်တာ |
| `STATUS_UNEXPECTED_MM_CREATE_ERR` | `0xC00000EA` | MM create error |
| `STATUS_UNEXPECTED_MM_MAP_ERROR` | `0xC00000EB` | MM map error |
| `STATUS_UNEXPECTED_MM_EXTEND_ERR` | `0xC00000EC` | MM extend error |
| `STATUS_NOT_LOGON_PROCESS` | `0xC00000ED` | Logon process မဟုတ်ဘူး |
| `STATUS_LOGON_SESSION_EXISTS` | `0xC00000EE` | Logon session ရှိပြီးသား |
| `STATUS_INVALID_PARAMETER_1` | `0xC00000EF` | Parameter 1 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_2` | `0xC00000F0` | Parameter 2 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_3` | `0xC00000F1` | Parameter 3 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_4` | `0xC00000F2` | Parameter 4 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_5` | `0xC00000F3` | Parameter 5 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_6` | `0xC00000F4` | Parameter 6 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_7` | `0xC00000F5` | Parameter 7 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_8` | `0xC00000F6` | Parameter 8 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_9` | `0xC00000F7` | Parameter 9 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_10` | `0xC00000F8` | Parameter 10 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_11` | `0xC00000F9` | Parameter 11 မမှန်ဘူး |
| `STATUS_INVALID_PARAMETER_12` | `0xC00000FA` | Parameter 12 မမှန်ဘူး |
| `STATUS_REDIRECTOR_NOT_STARTED` | `0xC00000FB` | Redirector မစရသေး |
| `STATUS_REDIRECTOR_STARTED` | `0xC00000FC` | Redirector စပြီးပြီ |
| `STATUS_STACK_OVERFLOW` | `0xC00000FD` | Stack ပြည့်သွားပြီ |
| `STATUS_NO_SUCH_PACKAGE` | `0xC00000FE` | Package မရှိဘူး |
| `STATUS_BAD_FUNCTION_TABLE` | `0xC00000FF` | Function table မမှန်ဘူး |
| `STATUS_VARIABLE_NOT_FOUND` | `0xC0000100` | Variable မတွေ့ဘူး |
| `STATUS_DIRECTORY_NOT_EMPTY` | `0xC0000101` | Folder မလွတ်ဘူး |
| `STATUS_FILE_CORRUPT_ERROR` | `0xC0000102` | ဖိုင် ပျက်နေတယ် |
| `STATUS_NOT_A_DIRECTORY` | `0xC0000103` | Folder မဟုတ်ဘူး |
| `STATUS_BAD_LOGON_SESSION_STATE` | `0xC0000104` | Logon session အခြေအနေ မမှန်ဘူး |
| `STATUS_LOGON_SESSION_COLLISION` | `0xC0000105` | Logon session တိုက်နေတယ် |
| `STATUS_NAME_TOO_LONG` | `0xC0000106` | နာမည် ရှည်လွန်းတယ် |
| `STATUS_FILES_OPEN` | `0xC0000107` | ဖိုင် ဖွင့်ထားတုန်း |
| `STATUS_CONNECTION_IN_USE` | `0xC0000108` | Connection သုံးနေတုန်း |
| `STATUS_MESSAGE_NOT_FOUND` | `0xC0000109` | Message မတွေ့ဘူး |
| `STATUS_PROCESS_IS_TERMINATING` | `0xC000010A` | Process ပြီးတော့မယ် |
| `STATUS_INVALID_LOGON_TYPE` | `0xC000010B` | Logon အမျိုးအစား မမှန်ဘူး |
| `STATUS_NO_GUID_TRANSLATION` | `0xC000010C` | GUID ပြောင်းလို့မရ |
| `STATUS_CANNOT_IMPERSONATE` | `0xC000010D` | Impersonate လုပ်လို့မရ |
| `STATUS_IMAGE_ALREADY_LOADED` | `0xC000010E` | Image load လုပ်ပြီးသား |
| `STATUS_ABIOS_NOT_PRESENT` | `0xC000010F` | ABIOS မရှိ |
| `STATUS_ABIOS_LID_NOT_EXIST` | `0xC0000110` | ABIOS LID မရှိ |
| `STATUS_ABIOS_LID_ALREADY_OWNED` | `0xC0000111` | ABIOS LID ပိုင်ပြီးသား |
| `STATUS_ABIOS_NOT_LID_OWNER` | `0xC0000112` | ABIOS LID ပိုင်ရှင် မဟုတ် |
| `STATUS_ABIOS_INVALID_COMMAND` | `0xC0000113` | ABIOS command မမှန်ဘူး |
| `STATUS_ABIOS_INVALID_LID` | `0xC0000114` | ABIOS LID မမှန်ဘူး |
| `STATUS_ABIOS_SELECTOR_NOT_AVAILABLE` | `0xC0000115` | ABIOS selector မရ |
| `STATUS_ABIOS_INVALID_SELECTOR` | `0xC0000116` | ABIOS selector မမှန်ဘူး |
| `STATUS_NO_LDT` | `0xC0000117` | LDT မရှိ |
| `STATUS_INVALID_LDT_SIZE` | `0xC0000118` | LDT အရွယ် မမှန်ဘူး |
| `STATUS_INVALID_LDT_OFFSET` | `0xC0000119` | LDT offset မမှန်ဘူး |
| `STATUS_INVALID_LDT_DESCRIPTOR` | `0xC000011A` | LDT descriptor မမှန်ဘူး |
| `STATUS_INVALID_IMAGE_NE_FORMAT` | `0xC000011B` | NE format မမှန်ဘူး |
| `STATUS_RXACT_INVALID_STATE` | `0xC000011C` | Transaction အခြေအနေ မမှန်ဘူး |
| `STATUS_RXACT_COMMIT_FAILURE` | `0xC000011D` | Transaction commit ကျ |
| `STATUS_MAPPED_FILE_SIZE_ZERO` | `0xC000011E` | Map လုပ်တဲ့ ဖိုင် အရွယ် 0 |
| `STATUS_TOO_MANY_OPENED_FILES` | `0xC000011F` | ဖိုင် အများကြီး ဖွင့်ထားတယ် |
| `STATUS_CANCELLED` | `0xC0000120` | ပယ်ဖျက်ခံရတယ် |
| `STATUS_CANNOT_DELETE` | `0xC0000121` | ဖျက်လို့မရ |
| `STATUS_INVALID_COMPUTER_NAME` | `0xC0000122` | Computer နာမည် မမှန်ဘူး |
| `STATUS_FILE_DELETED` | `0xC0000123` | ဖိုင် ဖျက်ခံရပြီ |
| `STATUS_SPECIAL_ACCOUNT` | `0xC0000124` | Special account |
| `STATUS_SPECIAL_GROUP` | `0xC0000125` | Special group |
| `STATUS_SPECIAL_USER` | `0xC0000126` | Special user |
| `STATUS_MEMBERS_PRIMARY_GROUP` | `0xC0000127` | Primary group အဖွဲ့ဝင် |
| `STATUS_FILE_CLOSED` | `0xC0000128` | ဖိုင် ပိတ်ပြီးပြီ |
| `STATUS_TOO_MANY_THREADS` | `0xC0000129` | Thread များလွန်းတယ် |
| `STATUS_THREAD_NOT_IN_PROCESS` | `0xC000012A` | Thread က process ထဲ မရှိ |
| `STATUS_TOKEN_ALREADY_IN_USE` | `0xC000012B` | Token သုံးနေပြီးသား |
| `STATUS_PAGEFILE_QUOTA_EXCEEDED` | `0xC000012C` | Pagefile quota ကျော် |
| `STATUS_COMMITMENT_LIMIT` | `0xC000012D` | Commitment limit |
| `STATUS_INVALID_IMAGE_LE_FORMAT` | `0xC000012E` | LE format မမှန်ဘူး |
| `STATUS_INVALID_IMAGE_NOT_MZ` | `0xC000012F` | MZ မဟုတ်ဘူး |
| `STATUS_INVALID_IMAGE_PROTECT` | `0xC0000130` | Image protection မမှန်ဘူး |
| `STATUS_INVALID_IMAGE_WIN_16` | `0xC0000131` | Win16 image |
| `STATUS_LOGON_SERVER_CONFLICT` | `0xC0000132` | Logon server တိုက်နေတယ် |
| `STATUS_TIME_DIFFERENCE_AT_DC` | `0xC0000133` | DC အချိန် ကွာတယ် |
| `STATUS_SYNCHRONIZATION_REQUIRED` | `0xC0000134` | Synchronization လိုတယ် |
| `STATUS_DLL_NOT_FOUND` | `0xC0000135` | DLL မတွေ့ဘူး |
| `STATUS_OPEN_FAILED` | `0xC0000136` | ဖွင့်တာ ကျ |
| `STATUS_IO_PRIVILEGE_FAILED` | `0xC0000137` | I/O privilege ကျ |
| `STATUS_ORDINAL_NOT_FOUND` | `0xC0000138` | Ordinal မတွေ့ဘူး |
| `STATUS_ENTRYPOINT_NOT_FOUND` | `0xC0000139` | Entry point မတွေ့ဘူး |
| `STATUS_CONTROL_C_EXIT` | `0xC000013A` | Ctrl+C နဲ့ ထွက် |
| `STATUS_LOCAL_DISCONNECT` | `0xC000013B` | Local disconnect |
| `STATUS_REMOTE_DISCONNECT` | `0xC000013C` | Remote disconnect |
| `STATUS_REMOTE_RESOURCES` | `0xC000013D` | Remote resource |
| `STATUS_LINK_FAILED` | `0xC000013E` | Link ကျ |
| `STATUS_LINK_TIMEOUT` | `0xC000013F` | Link timeout |
| `STATUS_INVALID_CONNECTION` | `0xC0000140` | Connection မမှန်ဘူး |
| `STATUS_INVALID_ADDRESS` | `0xC0000141` | Address မမှန်ဘူး |
| `STATUS_DLL_INIT_FAILED` | `0xC0000142` | DLL စတင်တာ ကျ |
| `STATUS_MISSING_SYSTEMFILE` | `0xC0000143` | System ဖိုင် ပျောက်နေတယ် |
| `STATUS_UNHANDLED_EXCEPTION` | `0xC0000144` | Exception မကိုင်တွယ်ဘူး |
| `STATUS_APP_INIT_FAILURE` | `0xC0000145` | Program စတင်တာ ကျ |
| `STATUS_PAGEFILE_CREATE_FAILED` | `0xC0000146` | Pagefile လုပ်တာ ကျ |
| `STATUS_NO_PAGEFILE` | `0xC0000147` | Pagefile မရှိ |
| `STATUS_INVALID_LEVEL` | `0xC0000148` | Level မမှန်ဘူး |
| `STATUS_WRONG_PASSWORD_CORE` | `0xC0000149` | Password မှားတယ် |
| `STATUS_ILLEGAL_FLOAT_CONTEXT` | `0xC000014A` | Float context မမှန်ဘူး |
| `STATUS_PIPE_BROKEN` | `0xC000014B` | Pipe ကျိုးသွားပြီ |
| `STATUS_REGISTRY_CORRUPT` | `0xC000014C` | Registry ပျက်နေတယ် |
| `STATUS_REGISTRY_IO_FAILED` | `0xC000014D` | Registry I/O ကျ |
| `STATUS_NO_EVENT_PAIR` | `0xC000014E` | Event pair မရှိ |
| `STATUS_UNRECOGNIZED_VOLUME` | `0xC000014F` | Volume မသိဘူး |
| `STATUS_SERIAL_NO_DEVICE_INITED` | `0xC0000150` | Serial device မစရသေး |
| `STATUS_NO_SUCH_ALIAS` | `0xC0000151` | Alias မရှိ |
| `STATUS_MEMBER_NOT_IN_ALIAS` | `0xC0000152` | Alias ထဲ မရှိ |
| `STATUS_MEMBER_IN_ALIAS` | `0xC0000153` | Alias ထဲ ရှိပြီးသား |
| `STATUS_ALIAS_EXISTS` | `0xC0000154` | Alias ရှိပြီးသား |
| `STATUS_LOGON_NOT_GRANTED` | `0xC0000155` | Logon ခွင့်မပြုဘူး |
| `STATUS_TOO_MANY_SECRETS` | `0xC0000156` | Secret များလွန်းတယ် |
| `STATUS_SECRET_TOO_LONG` | `0xC0000157` | Secret ရှည်လွန်းတယ် |
| `STATUS_INTERNAL_DB_ERROR` | `0xC0000158` | Internal DB error |
| `STATUS_FULLSCREEN_MODE` | `0xC0000159` | Fullscreen mode |
| `STATUS_TOO_MANY_CONTEXT_IDS` | `0xC000015A` | Context ID များလွန်းတယ် |
| `STATUS_LOGON_TYPE_NOT_GRANTED` | `0xC000015B` | Logon အမျိုးအစား ခွင့်မပြုဘူး |
| `STATUS_NOT_REGISTRY_FILE` | `0xC000015C` | Registry ဖိုင် မဟုတ်ဘူး |
| `STATUS_NT_CROSS_ENCRYPTION_REQUIRED` | `0xC000015D` | Cross encryption လိုတယ် |
| `STATUS_DOMAIN_CTRLR_CONFIG_ERROR` | `0xC000015E` | Domain controller config error |
| `STATUS_FT_MISSING_MEMBER` | `0xC000015F` | FT member ပျောက်နေတယ် |
| `STATUS_ILL_FORMED_SERVICE_ENTRY` | `0xC0000160` | Service entry ပုံစံ မမှန်ဘူး |
| `STATUS_ILLEGAL_CHARACTER` | `0xC0000161` | မရတဲ့ စာလုံး |
| `STATUS_UNMAPPABLE_CHARACTER` | `0xC0000162` | Map လုပ်လို့မရတဲ့ စာလုံး |
| `STATUS_UNDEFINED_CHARACTER` | `0xC0000163` | မသတ်မှတ်ထားတဲ့ စာလုံး |
| `STATUS_FLOPPY_VOLUME` | `0xC0000164` | Floppy volume |
| `STATUS_FLOPPY_ID_MARK_NOT_FOUND` | `0xC0000165` | Floppy ID mark မတွေ့ဘူး |
| `STATUS_FLOPPY_WRONG_CYLINDER` | `0xC0000166` | Floppy cylinder မှားတယ် |
| `STATUS_FLOPPY_UNKNOWN_ERROR` | `0xC0000167` | Floppy error |
| `STATUS_FLOPPY_BAD_REGISTERS` | `0xC0000168` | Floppy register မမှန်ဘူး |
| `STATUS_DISK_RECALIBRATE_FAILED` | `0xC0000169` | Disk recalibrate ကျ |
| `STATUS_DISK_OPERATION_FAILED` | `0xC000016A` | Disk လုပ်ဆောင်ချက် ကျ |
| `STATUS_DISK_RESET_FAILED` | `0xC000016B` | Disk reset ကျ |
| `STATUS_SHARED_IRQ_BUSY` | `0xC000016C` | IRQ အလုပ်များနေတယ် |
| `STATUS_FT_ORPHANING` | `0xC000016D` | FT orphaning |
| `STATUS_BIOS_FAILED_TO_CONNECT_INTERRUPT` | `0xC000016E` | BIOS interrupt ဆက်လို့မရ |
| `STATUS_PARTITION_FAILURE` | `0xC000016F` | Partition ကျ |
| `STATUS_INVALID_BLOCK_LENGTH` | `0xC0000170` | Block အရွယ် မမှန်ဘူး |
| `STATUS_DEVICE_NOT_PARTITIONED` | `0xC0000171` | Device partition မလုပ်ရသေး |
| `STATUS_UNABLE_TO_LOCK_MEDIA` | `0xC0000172` | Media lock လုပ်လို့မရ |
| `STATUS_UNABLE_TO_UNLOAD_MEDIA` | `0xC0000173` | Media ထုတ်လို့မရ |
| `STATUS_EOM_OVERFLOW` | `0xC0000174` | EOM overflow |
| `STATUS_NO_MEDIA` | `0xC0000175` | Media မရှိ |
| `STATUS_NO_SUCH_MEMBER` | `0xC0000176` | အဖွဲ့ဝင် မရှိ |
| `STATUS_INVALID_MEMBER` | `0xC0000177` | အဖွဲ့ဝင် မမှန်ဘူး |
| `STATUS_KEY_DELETED` | `0xC0000178` | Key ဖျက်ခံရပြီ |
| `STATUS_NO_LOG_SPACE` | `0xC0000179` | Log နေရာ မရှိ |
| `STATUS_TOO_MANY_SIDS` | `0xC000017A` | SID များလွန်းတယ် |
| `STATUS_LM_CROSS_ENCRYPTION_REQUIRED` | `0xC000017B` | LM cross encryption လိုတယ် |
| `STATUS_KEY_HAS_CHILDREN` | `0xC000017C` | Key မှာ child ရှိတယ် |
| `STATUS_CHILD_MUST_BE_VOLATILE` | `0xC000017D` | Child က volatile ဖြစ်ရမယ် |
| `STATUS_DEVICE_CONFIGURATION_ERROR` | `0xC000017E` | Device config error |
| `STATUS_DRIVER_INTERNAL_ERROR` | `0xC000017F` | Driver internal error |
| `STATUS_INVALID_DEVICE_STATE` | `0xC0000180` | Device အခြေအနေ မမှန်ဘူး |
| `STATUS_IO_DEVICE_ERROR` | `0xC0000181` | I/O device error |
| `STATUS_DEVICE_PROTOCOL_ERROR` | `0xC0000182` | Device protocol error |
| `STATUS_BACKUP_CONTROLLER` | `0xC0000183` | Backup controller |
| `STATUS_LOG_FILE_FULL` | `0xC0000184` | Log ဖိုင် ပြည့်ပြီ |
| `STATUS_TOO_LATE` | `0xC0000185` | နောက်ကျသွားပြီ |
| `STATUS_NO_TRUST_LSA_SECRET` | `0xC0000186` | Trust LSA secret မရှိ |
| `STATUS_NO_TRUST_SAM_ACCOUNT` | `0xC0000187` | Trust SAM account မရှိ |
| `STATUS_TRUSTED_DOMAIN_FAILURE` | `0xC0000188` | Trusted domain ကျ |
| `STATUS_TRUSTED_RELATIONSHIP_FAILURE` | `0xC0000189` | Trust relationship ကျ |
| `STATUS_EVENTLOG_FILE_CORRUPT` | `0xC000018A` | Event log ပျက်နေတယ် |
| `STATUS_EVENTLOG_CANT_START` | `0xC000018B` | Event log စလို့မရ |
| `STATUS_TRUST_FAILURE` | `0xC000018C` | Trust ကျ |
| `STATUS_MUTANT_LIMIT_EXCEEDED` | `0xC000018D` | Mutant limit ကျော် |
| `STATUS_NETLOGON_NOT_STARTED` | `0xC000018E` | Netlogon မစရသေး |
| `STATUS_ACCOUNT_EXPIRED` | `0xC000018F` | Account သက်တမ်းကုန်ပြီ |
| `STATUS_POSSIBLE_DEADLOCK` | `0xC0000190` | Deadlock ဖြစ်နိုင်တယ် |
| `STATUS_NETWORK_CREDENTIAL_CONFLICT` | `0xC0000191` | Network credential တိုက်နေတယ် |
| `STATUS_REMOTE_SESSION_LIMIT` | `0xC0000192` | Remote session limit |
| `STATUS_EVENTLOG_FILE_CHANGED` | `0xC0000193` | Event log ပြောင်းသွားပြီ |
| `STATUS_NOLOGON_INTERDOMAIN_TRUST_ACCOUNT` | `0xC0000194` | Interdomain trust account |
| `STATUS_NOLOGON_WORKSTATION_TRUST_ACCOUNT` | `0xC0000195` | Workstation trust account |
| `STATUS_NOLOGON_SERVER_TRUST_ACCOUNT` | `0xC0000196` | Server trust account |
| `STATUS_DOMAIN_TRUST_INCONSISTENT` | `0xC0000197` | Domain trust မညီဘူး |
| `STATUS_FS_DRIVER_REQUIRED` | `0xC0000198` | FS driver လိုတယ် |
| `STATUS_IMAGE_ALREADY_LOADED_AS_DLL` | `0xC0000199` | DLL အဖြစ် load ပြီးသား |
| `STATUS_NETWORK_OPEN_RESTRICTION` | `0xC000019A` | Network open ကန့်သတ်ချက် |
| `STATUS_NO_USER_SESSION_KEY` | `0xC000019B` | User session key မရှိ |
| `STATUS_USER_SESSION_DELETED` | `0xC000019C` | User session ဖျက်ခံရပြီ |
| `STATUS_RESOURCE_LANG_NOT_FOUND` | `0xC000019D` | Resource ဘာသာ မတွေ့ဘူး |
| `STATUS_INSUFF_SERVER_RESOURCES` | `0xC000019E` | Server resource မလုံလောက် |
| `STATUS_INVALID_BUFFER_SIZE` | `0xC000019F` | Buffer အရွယ် မမှန်ဘူး |
| `STATUS_INVALID_ADDRESS_COMPONENT` | `0xC00001A0` | Address အစိတ်အပိုင်း မမှန်ဘူး |
| `STATUS_INVALID_ADDRESS_WILDCARD` | `0xC00001A1` | Wildcard မမှန်ဘူး |
| `STATUS_TOO_MANY_ADDRESSES` | `0xC00001A2` | Address များလွန်းတယ် |
| `STATUS_ADDRESS_ALREADY_EXISTS` | `0xC00001A3` | Address ရှိပြီးသား |
| `STATUS_ADDRESS_CLOSED` | `0xC00001A4` | Address ပိတ်ပြီးပြီ |
| `STATUS_CONNECTION_DISCONNECTED` | `0xC00001A5` | Connection ပြတ်ပြီ |
| `STATUS_CONNECTION_RESET` | `0xC00001A6` | Connection reset |
| `STATUS_TOO_MANY_NODES` | `0xC00001A7` | Node များလွန်းတယ် |
| `STATUS_TRANSACTION_ABORTED` | `0xC00001A8` | Transaction ပယ်ဖျက်ခံရတယ် |
| `STATUS_TRANSACTION_TIMED_OUT` | `0xC00001A9` | Transaction timeout |
| `STATUS_TRANSACTION_NO_RELEASE` | `0xC00001AA` | Transaction release မရှိ |
| `STATUS_TRANSACTION_NO_MATCH` | `0xC00001AB` | Transaction မကိုက်ဘူး |
| `STATUS_TRANSACTION_RESPONDED` | `0xC00001AC` | Transaction ဖြေပြီးပြီ |
| `STATUS_TRANSACTION_INVALID_ID` | `0xC00001AD` | Transaction ID မမှန်ဘူး |
| `STATUS_TRANSACTION_INVALID_TYPE` | `0xC00001AE` | Transaction အမျိုးအစား မမှန်ဘူး |
| `STATUS_NOT_SERVER_SESSION` | `0xC00001AF` | Server session မဟုတ်ဘူး |
| `STATUS_NOT_CLIENT_SESSION` | `0xC00001B0` | Client session မဟုတ်ဘူး |
| `STATUS_CANNOT_LOAD_REGISTRY_FILE` | `0xC00001B1` | Registry ဖိုင် load လုပ်လို့မရ |
| `STATUS_DEBUG_ATTACH_FAILED` | `0xC00001B2` | Debug attach ကျ |
| `STATUS_SYSTEM_PROCESS_TERMINATED` | `0xC00001B3` | System process ပြီးသွားပြီ |
| `STATUS_DATA_NOT_ACCEPTED` | `0xC00001B4` | Data လက်မခံဘူး |
| `STATUS_NO_BROWSER_SERVERS_FOUND` | `0xC00001B5` | Browser server မတွေ့ဘူး |
| `STATUS_VDM_HARD_ERROR` | `0xC00001B6` | VDM hard error |
| `STATUS_DRIVER_CANCEL_TIMEOUT` | `0xC00001B7` | Driver cancel timeout |
| `STATUS_REPLY_MESSAGE_MISMATCH` | `0xC00001B8` | Reply message မကိုက်ဘူး |
| `STATUS_MAPPED_ALIGNMENT` | `0xC00001B9` | Mapped alignment |
| `STATUS_IMAGE_CHECKSUM_MISMATCH` | `0xC00001BA` | Image checksum မကိုက်ဘူး |
| `STATUS_LOST_WRITEBEHIND_DATA` | `0xC00001BB` | Write-behind data ပျောက်သွားပြီ |
| `STATUS_CLIENT_SERVER_PARAMETERS_INVALID` | `0xC00001BC` | Client/server parameter မမှန်ဘူး |
| `STATUS_PASSWORD_MUST_CHANGE` | `0xC00001BD` | Password ပြောင်းရမယ် |
| `STATUS_NOT_FOUND` | `0xC0000225` | မတွေ့ဘူး |
| `STATUS_PORT_NOT_SET` | `0xC0000353` | Port မသတ်မှတ်ရသေး |
| `STATUS_DEBUGGER_INACTIVE` | `0xC0000354` | Debugger မရှိဘူး |
| `STATUS_PROCESS_IS_PROTECTED` | `0xC0000712` | Protected process ဖြစ်နေတယ် |

NTSTATUS ရဲ့ အပေါ်ဆုံး 2 bit က severity: `00` = အောင်မြင်၊ `01` = သတင်းအချက်အလက်၊ `10` = သတိပေး၊ `11` = error။ `NT_SUCCESS(status)` macro နဲ့ စစ်ရတယ် (0 ထက် မငယ်ရင် အောင်မြင်)။
