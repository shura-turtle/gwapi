---
title: "NtUnmapViewOfSection values"
api: "NtUnmapViewOfSection"
slug_ref: "ntunmapviewofsection"
---

All the values used on this page are collected here — no need to look anywhere else.

## Return value — main NTSTATUS values

| Name | Hex | Meaning |
|---|---|---|
| `STATUS_SUCCESS` | `0x00000000` | Success |
| `STATUS_WAIT_0` | `0x00000000` | Wait completed |
| `STATUS_ABANDONED_WAIT_0` | `0x00000080` | Abandoned mutex |
| `STATUS_USER_APC` | `0x000000C0` | User APC |
| `STATUS_ALERTED` | `0x00000101` | Alerted |
| `STATUS_TIMEOUT` | `0x00000102` | Timed out |
| `STATUS_PENDING` | `0x00000103` | Still in progress |
| `STATUS_REPARSE` | `0x00000104` | Reparse |
| `STATUS_MORE_ENTRIES` | `0x00000105` | There are more entries |
| `STATUS_NOT_ALL_ASSIGNED` | `0x00000106` | Not all privileges were assigned |
| `STATUS_SOME_NOT_MAPPED` | `0x00000107` | Some could not be mapped |
| `STATUS_OPLOCK_BREAK_IN_PROGRESS` | `0x00000108` | Oplock break |
| `STATUS_VOLUME_MOUNTED` | `0x00000109` | Volume mount completed |
| `STATUS_RXACT_COMMITTED` | `0x0000010A` | Transaction commit |
| `STATUS_NOTIFY_CLEANUP` | `0x0000010B` | Notify cleanup |
| `STATUS_NOTIFY_ENUM_DIR` | `0x0000010C` | Directory enum |
| `STATUS_NO_QUOTAS_FOR_ACCOUNT` | `0x0000010D` | No quota |
| `STATUS_PRIMARY_TRANSPORT_CONNECT_FAILED` | `0x0000010E` | Transport connect failed |
| `STATUS_PAGE_FAULT_TRANSITION` | `0x00000110` | Page fault transition |
| `STATUS_PAGE_FAULT_DEMAND_ZERO` | `0x00000111` | Page fault demand zero |
| `STATUS_PAGE_FAULT_COPY_ON_WRITE` | `0x00000112` | Page fault copy-on-write |
| `STATUS_PAGE_FAULT_GUARD_PAGE` | `0x00000113` | Guard page fault |
| `STATUS_PAGE_FAULT_PAGING_FILE` | `0x00000114` | Paging file fault |
| `STATUS_CACHE_PAGE_LOCKED` | `0x00000115` | Cache page lock |
| `STATUS_CRASH_DUMP` | `0x00000116` | Crash dump |
| `STATUS_BUFFER_ALL_ZEROS` | `0x00000117` | Buffer is all zeros |
| `STATUS_REPARSE_OBJECT` | `0x00000118` | Reparse object |
| `STATUS_RESOURCE_REQUIREMENTS_CHANGED` | `0x00000119` | Resource requirements changed |
| `STATUS_TRANSLATION_COMPLETE` | `0x0000011A` | Translation completed |
| `STATUS_NOTHING_TO_TERMINATE` | `0x0000011B` | Nothing to terminate |
| `STATUS_PROCESS_NOT_IN_JOB` | `0x0000011C` | Not in a job |
| `STATUS_PROCESS_IN_JOB` | `0x0000011D` | In a job |
| `STATUS_VOLSNAP_HIBERNATE_READY` | `0x0000011E` | Ready to hibernate |
| `STATUS_FSFILTER_OP_COMPLETED_SUCCESSFULLY` | `0x0000011F` | FS filter completed |
| `STATUS_INTERRUPT_VECTOR_ALREADY_CONNECTED` | `0x00000120` | Interrupt vector already connected |
| `STATUS_INTERRUPT_STILL_CONNECTED` | `0x00000121` | Interrupt still connected |
| `STATUS_WAIT_FOR_OPLOCK` | `0x00000122` | Wait for oplock |
| `STATUS_DBG_EXCEPTION_HANDLED` | `0x00010001` | Debug exception handled |
| `STATUS_DBG_CONTINUE` | `0x00010002` | Debug continue |
| `STATUS_OBJECT_NAME_EXISTS` | `0x40000000` | Name already exists |
| `STATUS_THREAD_WAS_SUSPENDED` | `0x40000001` | Thread was suspended |
| `STATUS_WORKING_SET_LIMIT_RANGE` | `0x40000002` | Working set limit |
| `STATUS_IMAGE_NOT_AT_BASE` | `0x40000003` | Image is not at its base |
| `STATUS_RXACT_STATE_CREATED` | `0x40000004` | Transaction state created |
| `STATUS_SEGMENT_NOTIFICATION` | `0x40000005` | Segment notification |
| `STATUS_LOCAL_USER_SESSION_KEY` | `0x40000006` | Local user session key |
| `STATUS_BAD_CURRENT_DIRECTORY` | `0x40000007` | Invalid current directory |
| `STATUS_SERIAL_MORE_WRITES` | `0x40000008` | More serial writes remain |
| `STATUS_REGISTRY_RECOVERED` | `0x40000009` | Registry recovered |
| `STATUS_FT_READ_RECOVERY_FROM_BACKUP` | `0x4000000A` | Read recovery from backup |
| `STATUS_FT_WRITE_RECOVERY` | `0x4000000B` | Write recovery |
| `STATUS_SERIAL_COUNTER_TIMEOUT` | `0x4000000C` | Serial counter timeout |
| `STATUS_NULL_LM_PASSWORD` | `0x4000000D` | Empty LM password |
| `STATUS_IMAGE_MACHINE_TYPE_MISMATCH` | `0x4000000E` | Image CPU type mismatch |
| `STATUS_RECEIVE_PARTIAL` | `0x4000000F` | Partial receive |
| `STATUS_RECEIVE_EXPEDITED` | `0x40000010` | Expedited receive |
| `STATUS_RECEIVE_PARTIAL_EXPEDITED` | `0x40000011` | Partial expedited receive |
| `STATUS_EVENT_DONE` | `0x40000012` | Event completed |
| `STATUS_EVENT_PENDING` | `0x40000013` | Event waiting |
| `STATUS_CHECKING_FILE_SYSTEM` | `0x40000014` | Checking the file system |
| `STATUS_FATAL_APP_EXIT` | `0x40000015` | Fatal application exit |
| `STATUS_PREDEFINED_HANDLE` | `0x40000016` | Predefined handle |
| `STATUS_WAS_UNLOCKED` | `0x40000017` | Was unlocked |
| `STATUS_SERVICE_NOTIFICATION` | `0x40000018` | Service notification |
| `STATUS_WAS_LOCKED` | `0x40000019` | Was locked |
| `STATUS_LOG_HARD_ERROR` | `0x4000001A` | Hard error log |
| `STATUS_ALREADY_WIN32` | `0x4000001B` | Already Win32 |
| `STATUS_WX86_UNSIMULATE` | `0x4000001C` | Wx86 unsimulate |
| `STATUS_WX86_CONTINUE` | `0x4000001D` | Wx86 continue |
| `STATUS_WX86_SINGLE_STEP` | `0x4000001E` | Wx86 single step |
| `STATUS_WX86_BREAKPOINT` | `0x4000001F` | Wx86 breakpoint |
| `STATUS_WX86_EXCEPTION_CONTINUE` | `0x40000020` | Wx86 exception continue |
| `STATUS_WX86_EXCEPTION_LASTCHANCE` | `0x40000021` | Wx86 last chance |
| `STATUS_WX86_EXCEPTION_CHAIN` | `0x40000022` | Wx86 exception chain |
| `STATUS_IMAGE_MACHINE_TYPE_MISMATCH_EXE` | `0x40000023` | Exe CPU mismatch |
| `STATUS_NO_YIELD_PERFORMED` | `0x40000024` | No yield was performed |
| `STATUS_TIMER_RESUME_IGNORED` | `0x40000025` | Timer resume ignored |
| `STATUS_ARBITRATION_UNHANDLED` | `0x40000026` | Arbitration unhandled |
| `STATUS_CARDBUS_NOT_SUPPORTED` | `0x40000027` | CardBus not supported |
| `STATUS_WX86_CREATEWX86TIB` | `0x40000028` | Create Wx86 TIB |
| `STATUS_MP_PROCESSOR_MISMATCH` | `0x40000029` | Processor mismatch |
| `STATUS_HIBERNATED` | `0x4000002A` | Hibernated |
| `STATUS_RESUME_HIBERNATION` | `0x4000002B` | Resume from hibernation |
| `STATUS_FIRMWARE_UPDATED` | `0x4000002C` | Firmware update completed |
| `STATUS_DRIVERS_LEAKING_LOCKED_PAGES` | `0x4000002D` | Drivers are leaking locked pages |
| `STATUS_WAKE_SYSTEM` | `0x4000002E` | System woke up |
| `STATUS_WAIT_1` | `0x4000002F` | Wait 1 |
| `STATUS_WAIT_2` | `0x40000030` | Wait 2 |
| `STATUS_WAIT_3` | `0x40000031` | Wait 3 |
| `STATUS_WAIT_63` | `0x4000006E` | Wait 63 |
| `STATUS_ABANDONED_WAIT_63` | `0x400000EE` | Abandoned wait 63 |
| `STATUS_KERNEL_APC` | `0x40000100` | Kernel APC |
| `STATUS_GUARD_PAGE_VIOLATION` | `0x80000001` | Guard page violation |
| `STATUS_DATATYPE_MISALIGNMENT` | `0x80000002` | Invalid alignment |
| `STATUS_BREAKPOINT` | `0x80000003` | Breakpoint |
| `STATUS_SINGLE_STEP` | `0x80000004` | Single step |
| `STATUS_BUFFER_OVERFLOW` | `0x80000005` | Buffer too small — often returns the required size |
| `STATUS_NO_MORE_FILES` | `0x80000006` | No more files |
| `STATUS_WAKE_SYSTEM_DEBUGGER` | `0x80000007` | Debugger woke up |
| `STATUS_HANDLES_CLOSED` | `0x8000000A` | Handles closed |
| `STATUS_NO_INHERITANCE` | `0x8000000B` | No inheritance |
| `STATUS_GUID_SUBSTITUTION_MADE` | `0x8000000C` | GUID substitution made |
| `STATUS_PARTIAL_COPY` | `0x8000000D` | Only partially copied |
| `STATUS_DEVICE_PAPER_EMPTY` | `0x8000000E` | Out of paper |
| `STATUS_DEVICE_POWERED_OFF` | `0x8000000F` | Device is powered off |
| `STATUS_DEVICE_OFF_LINE` | `0x80000010` | Device offline |
| `STATUS_DEVICE_BUSY` | `0x80000011` | Device is busy |
| `STATUS_NO_MORE_EAS` | `0x80000012` | No more EAs |
| `STATUS_INVALID_EA_NAME` | `0x80000013` | Invalid EA name |
| `STATUS_EA_LIST_INCONSISTENT` | `0x80000014` | EA list is inconsistent |
| `STATUS_INVALID_EA_FLAG` | `0x80000015` | Invalid EA flag |
| `STATUS_VERIFY_REQUIRED` | `0x80000016` | Verify required |
| `STATUS_EXTRANEOUS_INFORMATION` | `0x80000017` | Extraneous information |
| `STATUS_RXACT_COMMIT_NECESSARY` | `0x80000018` | Transaction commit required |
| `STATUS_NO_MORE_ENTRIES` | `0x8000001A` | No more entries |
| `STATUS_FILEMARK_DETECTED` | `0x8000001B` | Filemark found |
| `STATUS_MEDIA_CHANGED` | `0x8000001C` | Media changed |
| `STATUS_BUS_RESET` | `0x8000001D` | Bus reset |
| `STATUS_END_OF_MEDIA` | `0x8000001E` | End of media |
| `STATUS_BEGINNING_OF_MEDIA` | `0x8000001F` | Beginning of media |
| `STATUS_MEDIA_CHECK` | `0x80000020` | Media check |
| `STATUS_SETMARK_DETECTED` | `0x80000021` | Setmark found |
| `STATUS_NO_DATA_DETECTED` | `0x80000022` | No data detected |
| `STATUS_REDIRECTOR_HAS_OPEN_HANDLES` | `0x80000023` | Redirector still has open handles |
| `STATUS_SERVER_HAS_OPEN_HANDLES` | `0x80000024` | Server still has open handles |
| `STATUS_ALREADY_DISCONNECTED` | `0x80000025` | Already disconnected |
| `STATUS_LONGJUMP` | `0x80000026` | Long jump |
| `STATUS_CLEANER_CARTRIDGE_INSTALLED` | `0x80000027` | Cleaner cartridge installed |
| `STATUS_PLUGPLAY_QUERY_VETOED` | `0x80000028` | Plug and Play query vetoed |
| `STATUS_UNWIND_CONSOLIDATE` | `0x80000029` | Unwind consolidate |
| `STATUS_REGISTRY_HIVE_RECOVERED` | `0x8000002A` | Registry hive recovered |
| `STATUS_DLL_MIGHT_BE_INSECURE` | `0x8000002B` | DLL might be insecure |
| `STATUS_DLL_MIGHT_BE_INCOMPATIBLE` | `0x8000002C` | DLL might be incompatible |
| `STATUS_DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | Debug exception not handled |
| `STATUS_CLUSTER_NODE_ALREADY_UP` | `0xC0130001` | Cluster node already up |
| `STATUS_UNSUCCESSFUL` | `0xC0000001` | Unsuccessful (generic) |
| `STATUS_NOT_IMPLEMENTED` | `0xC0000002` | Not implemented |
| `STATUS_INVALID_INFO_CLASS` | `0xC0000003` | Invalid information class |
| `STATUS_INFO_LENGTH_MISMATCH` | `0xC0000004` | Size mismatch |
| `STATUS_ACCESS_VIOLATION` | `0xC0000005` | Cannot access the memory |
| `STATUS_IN_PAGE_ERROR` | `0xC0000006` | Page-in failed |
| `STATUS_PAGEFILE_QUOTA` | `0xC0000007` | Pagefile quota exceeded |
| `STATUS_INVALID_HANDLE` | `0xC0000008` | Invalid handle |
| `STATUS_BAD_INITIAL_STACK` | `0xC0000009` | Invalid initial stack |
| `STATUS_BAD_INITIAL_PC` | `0xC000000A` | Invalid initial PC |
| `STATUS_INVALID_CID` | `0xC000000B` | Invalid client ID |
| `STATUS_TIMER_NOT_CANCELED` | `0xC000000C` | Timer not cancelled yet |
| `STATUS_INVALID_PARAMETER` | `0xC000000D` | Invalid parameter |
| `STATUS_NO_SUCH_DEVICE` | `0xC000000E` | No device |
| `STATUS_NO_SUCH_FILE` | `0xC000000F` | No file |
| `STATUS_INVALID_DEVICE_REQUEST` | `0xC0000010` | Invalid device request |
| `STATUS_END_OF_FILE` | `0xC0000011` | Reached end of file |
| `STATUS_WRONG_VOLUME` | `0xC0000012` | Wrong volume |
| `STATUS_NO_MEDIA_IN_DEVICE` | `0xC0000013` | No media in the device |
| `STATUS_UNRECOGNIZED_MEDIA` | `0xC0000014` | Unrecognized media |
| `STATUS_NONEXISTENT_SECTOR` | `0xC0000015` | No sector |
| `STATUS_MORE_PROCESSING_REQUIRED` | `0xC0000016` | More processing required |
| `STATUS_NO_MEMORY` | `0xC0000017` | Not enough memory |
| `STATUS_CONFLICTING_ADDRESSES` | `0xC0000018` | Address conflict |
| `STATUS_NOT_MAPPED_VIEW` | `0xC0000019` | Not a mapped view |
| `STATUS_UNABLE_TO_FREE_VM` | `0xC000001A` | Unable to free VM |
| `STATUS_UNABLE_TO_DELETE_SECTION` | `0xC000001B` | Unable to delete the section |
| `STATUS_INVALID_SYSTEM_SERVICE` | `0xC000001C` | Invalid system service |
| `STATUS_ILLEGAL_INSTRUCTION` | `0xC000001D` | Illegal instruction |
| `STATUS_INVALID_LOCK_SEQUENCE` | `0xC000001E` | Invalid lock sequence |
| `STATUS_INVALID_VIEW_SIZE` | `0xC000001F` | Invalid view size |
| `STATUS_INVALID_FILE_FOR_SECTION` | `0xC0000020` | Invalid file for the section |
| `STATUS_ALREADY_COMMITTED` | `0xC0000021` | Already committed |
| `STATUS_ACCESS_DENIED` | `0xC0000022` | Access denied |
| `STATUS_BUFFER_TOO_SMALL` | `0xC0000023` | Buffer too small |
| `STATUS_OBJECT_TYPE_MISMATCH` | `0xC0000024` | Object type mismatch |
| `STATUS_NONCONTINUABLE_EXCEPTION` | `0xC0000025` | Noncontinuable exception |
| `STATUS_INVALID_DISPOSITION` | `0xC0000026` | Invalid disposition |
| `STATUS_UNWIND` | `0xC0000027` | Unwind |
| `STATUS_BAD_STACK` | `0xC0000028` | Invalid stack |
| `STATUS_INVALID_UNWIND_TARGET` | `0xC0000029` | Invalid unwind target |
| `STATUS_NOT_LOCKED` | `0xC000002A` | Not locked |
| `STATUS_PARITY_ERROR` | `0xC000002B` | Parity error |
| `STATUS_UNABLE_TO_DECOMMIT_VM` | `0xC000002C` | Unable to decommit VM |
| `STATUS_NOT_COMMITTED` | `0xC000002D` | Not committed yet |
| `STATUS_INVALID_PORT_ATTRIBUTES` | `0xC000002E` | Invalid port attribute |
| `STATUS_PORT_MESSAGE_TOO_LONG` | `0xC000002F` | Port message too long |
| `STATUS_INVALID_PARAMETER_MIX` | `0xC0000030` | Invalid parameter mix |
| `STATUS_INVALID_QUOTA_LOWER` | `0xC0000031` | Invalid quota lowering |
| `STATUS_DISK_CORRUPT_ERROR` | `0xC0000032` | Disk is corrupt |
| `STATUS_OBJECT_NAME_INVALID` | `0xC0000033` | Invalid name |
| `STATUS_OBJECT_NAME_NOT_FOUND` | `0xC0000034` | Name not found |
| `STATUS_OBJECT_NAME_COLLISION` | `0xC0000035` | Name collision (already exists) |
| `STATUS_PORT_DISCONNECTED` | `0xC0000037` | Port connection disconnected |
| `STATUS_DEVICE_ALREADY_ATTACHED` | `0xC0000038` | Device already attached |
| `STATUS_OBJECT_PATH_INVALID` | `0xC0000039` | Invalid path |
| `STATUS_OBJECT_PATH_NOT_FOUND` | `0xC000003A` | Path not found |
| `STATUS_OBJECT_PATH_SYNTAX_BAD` | `0xC000003B` | Bad path syntax |
| `STATUS_DATA_OVERRUN` | `0xC000003C` | Data overrun |
| `STATUS_DATA_LATE_ERROR` | `0xC000003D` | Late data error |
| `STATUS_DATA_ERROR` | `0xC000003E` | Data error |
| `STATUS_CRC_ERROR` | `0xC000003F` | CRC error |
| `STATUS_SECTION_TOO_BIG` | `0xC0000040` | Section too large |
| `STATUS_PORT_CONNECTION_REFUSED` | `0xC0000041` | Port connection refused |
| `STATUS_INVALID_PORT_HANDLE` | `0xC0000042` | Invalid port handle |
| `STATUS_SHARING_VIOLATION` | `0xC0000043` | Cannot open because someone else has it open |
| `STATUS_QUOTA_EXCEEDED` | `0xC0000044` | Quota exceeded |
| `STATUS_INVALID_PAGE_PROTECTION` | `0xC0000045` | Invalid page protection |
| `STATUS_MUTANT_NOT_OWNED` | `0xC0000046` | Not the mutex owner |
| `STATUS_SEMAPHORE_LIMIT_EXCEEDED` | `0xC0000047` | Semaphore limit exceeded |
| `STATUS_PORT_ALREADY_SET` | `0xC0000048` | Port already set |
| `STATUS_SECTION_NOT_IMAGE` | `0xC0000049` | Section is not an image |
| `STATUS_SUSPEND_COUNT_EXCEEDED` | `0xC000004A` | Suspend count exceeded |
| `STATUS_THREAD_IS_TERMINATING` | `0xC000004B` | Thread is terminating |
| `STATUS_BAD_WORKING_SET_LIMIT` | `0xC000004C` | Invalid working set limit |
| `STATUS_INCOMPATIBLE_FILE_MAP` | `0xC000004D` | File map mismatch |
| `STATUS_SECTION_PROTECTION` | `0xC000004E` | Section protection |
| `STATUS_EAS_NOT_SUPPORTED` | `0xC000004F` | EAs not supported |
| `STATUS_EA_TOO_LARGE` | `0xC0000050` | EA too large |
| `STATUS_NONEXISTENT_EA_ENTRY` | `0xC0000051` | No EA |
| `STATUS_NO_EAS_ON_FILE` | `0xC0000052` | No EAs on the file |
| `STATUS_EA_CORRUPT_ERROR` | `0xC0000053` | EA is corrupt |
| `STATUS_FILE_LOCK_CONFLICT` | `0xC0000054` | File lock conflict |
| `STATUS_LOCK_NOT_GRANTED` | `0xC0000055` | Lock not granted |
| `STATUS_DELETE_PENDING` | `0xC0000056` | Delete pending |
| `STATUS_CTL_FILE_NOT_SUPPORTED` | `0xC0000057` | CTL file not supported |
| `STATUS_UNKNOWN_REVISION` | `0xC0000058` | Unknown revision |
| `STATUS_REVISION_MISMATCH` | `0xC0000059` | Revision mismatch |
| `STATUS_INVALID_OWNER` | `0xC000005A` | Invalid owner |
| `STATUS_INVALID_PRIMARY_GROUP` | `0xC000005B` | Invalid primary group |
| `STATUS_NO_IMPERSONATION_TOKEN` | `0xC000005C` | No impersonation token |
| `STATUS_CANT_DISABLE_MANDATORY` | `0xC000005D` | Cannot disable mandatory |
| `STATUS_NO_LOGON_SERVERS` | `0xC000005E` | No logon server |
| `STATUS_NO_SUCH_LOGON_SESSION` | `0xC000005F` | No logon session |
| `STATUS_NO_SUCH_PRIVILEGE` | `0xC0000060` | No privilege |
| `STATUS_PRIVILEGE_NOT_HELD` | `0xC0000061` | Privilege not held |
| `STATUS_INVALID_ACCOUNT_NAME` | `0xC0000062` | Invalid account name |
| `STATUS_USER_EXISTS` | `0xC0000063` | User already exists |
| `STATUS_NO_SUCH_USER` | `0xC0000064` | No user |
| `STATUS_GROUP_EXISTS` | `0xC0000065` | Group already exists |
| `STATUS_NO_SUCH_GROUP` | `0xC0000066` | No group |
| `STATUS_MEMBER_IN_GROUP` | `0xC0000067` | Already in the group |
| `STATUS_MEMBER_NOT_IN_GROUP` | `0xC0000068` | Not in the group |
| `STATUS_LAST_ADMIN` | `0xC0000069` | Last admin |
| `STATUS_WRONG_PASSWORD` | `0xC000006A` | Password is wrong |
| `STATUS_ILL_FORMED_PASSWORD` | `0xC000006B` | Ill-formed password |
| `STATUS_PASSWORD_RESTRICTION` | `0xC000006C` | Password restriction |
| `STATUS_LOGON_FAILURE` | `0xC000006D` | Logon failed |
| `STATUS_ACCOUNT_RESTRICTION` | `0xC000006E` | Account restriction |
| `STATUS_INVALID_LOGON_HOURS` | `0xC000006F` | Invalid logon time |
| `STATUS_INVALID_WORKSTATION` | `0xC0000070` | Invalid workstation |
| `STATUS_PASSWORD_EXPIRED` | `0xC0000071` | Password expired |
| `STATUS_ACCOUNT_DISABLED` | `0xC0000072` | Account is disabled |
| `STATUS_NONE_MAPPED` | `0xC0000073` | None mapped |
| `STATUS_TOO_MANY_LUIDS_REQUESTED` | `0xC0000074` | Too many LUIDs requested |
| `STATUS_LUIDS_EXHAUSTED` | `0xC0000075` | LUIDs exhausted |
| `STATUS_INVALID_SUB_AUTHORITY` | `0xC0000076` | Invalid sub-authority |
| `STATUS_INVALID_ACL` | `0xC0000077` | Invalid ACL |
| `STATUS_INVALID_SID` | `0xC0000078` | Invalid SID |
| `STATUS_INVALID_SECURITY_DESCR` | `0xC0000079` | Invalid security descriptor |
| `STATUS_PROCEDURE_NOT_FOUND` | `0xC000007A` | Function not found |
| `STATUS_INVALID_IMAGE_FORMAT` | `0xC000007B` | Invalid image format |
| `STATUS_NO_TOKEN` | `0xC000007C` | No token |
| `STATUS_BAD_INHERITANCE_ACL` | `0xC000007D` | Invalid inheritance ACL |
| `STATUS_RANGE_NOT_LOCKED` | `0xC000007E` | Range not locked |
| `STATUS_DISK_FULL` | `0xC000007F` | Disk full |
| `STATUS_SERVER_DISABLED` | `0xC0000080` | Server disabled |
| `STATUS_SERVER_NOT_DISABLED` | `0xC0000081` | Server not disabled |
| `STATUS_TOO_MANY_GUIDS_REQUESTED` | `0xC0000082` | Too many GUIDs requested |
| `STATUS_GUIDS_EXHAUSTED` | `0xC0000083` | GUIDs exhausted |
| `STATUS_INVALID_ID_AUTHORITY` | `0xC0000084` | Invalid ID authority |
| `STATUS_AGENTS_EXHAUSTED` | `0xC0000085` | Agents exhausted |
| `STATUS_INVALID_VOLUME_LABEL` | `0xC0000086` | Invalid volume label |
| `STATUS_SECTION_NOT_EXTENDED` | `0xC0000087` | Section not extended yet |
| `STATUS_NOT_MAPPED_DATA` | `0xC0000088` | Not mapped data |
| `STATUS_RESOURCE_DATA_NOT_FOUND` | `0xC0000089` | Resource data not found |
| `STATUS_RESOURCE_TYPE_NOT_FOUND` | `0xC000008A` | Resource type not found |
| `STATUS_RESOURCE_NAME_NOT_FOUND` | `0xC000008B` | Resource name not found |
| `STATUS_ARRAY_BOUNDS_EXCEEDED` | `0xC000008C` | Array bounds exceeded |
| `STATUS_FLOAT_DENORMAL_OPERAND` | `0xC000008D` | Float denormal |
| `STATUS_FLOAT_DIVIDE_BY_ZERO` | `0xC000008E` | Float divide by zero |
| `STATUS_FLOAT_INEXACT_RESULT` | `0xC000008F` | Float inexact result |
| `STATUS_FLOAT_INVALID_OPERATION` | `0xC0000090` | Invalid float operation |
| `STATUS_FLOAT_OVERFLOW` | `0xC0000091` | Float overflow |
| `STATUS_FLOAT_STACK_CHECK` | `0xC0000092` | Float stack check |
| `STATUS_FLOAT_UNDERFLOW` | `0xC0000093` | Float underflow |
| `STATUS_INTEGER_DIVIDE_BY_ZERO` | `0xC0000094` | Integer divide by zero |
| `STATUS_INTEGER_OVERFLOW` | `0xC0000095` | Integer overflow |
| `STATUS_PRIVILEGED_INSTRUCTION` | `0xC0000096` | Privileged instruction |
| `STATUS_TOO_MANY_PAGING_FILES` | `0xC0000097` | Too many paging files |
| `STATUS_FILE_INVALID` | `0xC0000098` | Invalid file |
| `STATUS_ALLOTTED_SPACE_EXCEEDED` | `0xC0000099` | Allotted space exceeded |
| `STATUS_INSUFFICIENT_RESOURCES` | `0xC000009A` | Insufficient resources |
| `STATUS_DFS_EXIT_PATH_FOUND` | `0xC000009B` | DFS exit path found |
| `STATUS_DEVICE_DATA_ERROR` | `0xC000009C` | Device data error |
| `STATUS_DEVICE_NOT_CONNECTED` | `0xC000009D` | Device not connected |
| `STATUS_DEVICE_POWER_FAILURE` | `0xC000009E` | Device power failure |
| `STATUS_FREE_VM_NOT_AT_BASE` | `0xC000009F` | Free VM is not at the base |
| `STATUS_MEMORY_NOT_ALLOCATED` | `0xC00000A0` | Memory not allocated yet |
| `STATUS_WORKING_SET_QUOTA` | `0xC00000A1` | Working set quota |
| `STATUS_MEDIA_WRITE_PROTECTED` | `0xC00000A2` | Media write-protect |
| `STATUS_DEVICE_NOT_READY` | `0xC00000A3` | Device not ready |
| `STATUS_INVALID_GROUP_ATTRIBUTES` | `0xC00000A4` | Invalid group attribute |
| `STATUS_BAD_IMPERSONATION_LEVEL` | `0xC00000A5` | Invalid impersonation level |
| `STATUS_CANT_OPEN_ANONYMOUS` | `0xC00000A6` | Cannot open anonymous |
| `STATUS_BAD_VALIDATION_CLASS` | `0xC00000A7` | Invalid validation class |
| `STATUS_BAD_TOKEN_TYPE` | `0xC00000A8` | Invalid token type |
| `STATUS_BAD_MASTER_BOOT_RECORD` | `0xC00000A9` | Invalid MBR |
| `STATUS_INSTRUCTION_MISALIGNMENT` | `0xC00000AA` | Invalid instruction alignment |
| `STATUS_INSTANCE_NOT_AVAILABLE` | `0xC00000AB` | Instance not available |
| `STATUS_PIPE_NOT_AVAILABLE` | `0xC00000AC` | Pipe not available |
| `STATUS_INVALID_PIPE_STATE` | `0xC00000AD` | Invalid pipe state |
| `STATUS_PIPE_BUSY` | `0xC00000AE` | Pipe is busy |
| `STATUS_ILLEGAL_FUNCTION` | `0xC00000AF` | Illegal function |
| `STATUS_PIPE_DISCONNECTED` | `0xC00000B0` | Pipe connection disconnected |
| `STATUS_PIPE_CLOSING` | `0xC00000B1` | Pipe closing |
| `STATUS_PIPE_CONNECTED` | `0xC00000B2` | Pipe already connected |
| `STATUS_PIPE_LISTENING` | `0xC00000B3` | Pipe listening |
| `STATUS_INVALID_READ_MODE` | `0xC00000B4` | Invalid read mode |
| `STATUS_IO_TIMEOUT` | `0xC00000B5` | I/O timeout |
| `STATUS_FILE_FORCED_CLOSED` | `0xC00000B6` | File forcibly closed |
| `STATUS_PROFILING_NOT_STARTED` | `0xC00000B7` | Profiling not started yet |
| `STATUS_PROFILING_NOT_STOPPED` | `0xC00000B8` | Profiling not stopped yet |
| `STATUS_COULD_NOT_INTERPRET` | `0xC00000B9` | Could not interpret |
| `STATUS_FILE_IS_A_DIRECTORY` | `0xC00000BA` | File is a directory |
| `STATUS_NOT_SUPPORTED` | `0xC00000BB` | Not supported |
| `STATUS_REMOTE_NOT_LISTENING` | `0xC00000BC` | Remote not listening |
| `STATUS_DUPLICATE_NAME` | `0xC00000BD` | Duplicate name |
| `STATUS_BAD_NETWORK_PATH` | `0xC00000BE` | Invalid network path |
| `STATUS_NETWORK_BUSY` | `0xC00000BF` | Network is busy |
| `STATUS_DEVICE_DOES_NOT_EXIST` | `0xC00000C0` | No device |
| `STATUS_TOO_MANY_COMMANDS` | `0xC00000C1` | Too many commands |
| `STATUS_ADAPTER_HARDWARE_ERROR` | `0xC00000C2` | Adapter hardware error |
| `STATUS_INVALID_NETWORK_RESPONSE` | `0xC00000C3` | Invalid network response |
| `STATUS_UNEXPECTED_NETWORK_ERROR` | `0xC00000C4` | Unexpected network error |
| `STATUS_BAD_REMOTE_ADAPTER` | `0xC00000C5` | Invalid remote adapter |
| `STATUS_PRINT_QUEUE_FULL` | `0xC00000C6` | Print queue full |
| `STATUS_NO_SPOOL_SPACE` | `0xC00000C7` | No spool space |
| `STATUS_PRINT_CANCELLED` | `0xC00000C8` | Print was cancelled |
| `STATUS_NETWORK_NAME_DELETED` | `0xC00000C9` | Network name was deleted |
| `STATUS_NETWORK_ACCESS_DENIED` | `0xC00000CA` | Network access denied |
| `STATUS_BAD_DEVICE_TYPE` | `0xC00000CB` | Invalid device type |
| `STATUS_BAD_NETWORK_NAME` | `0xC00000CC` | Invalid network name |
| `STATUS_TOO_MANY_NAMES` | `0xC00000CD` | Too many names |
| `STATUS_TOO_MANY_SESSIONS` | `0xC00000CE` | Too many sessions |
| `STATUS_SHARING_PAUSED` | `0xC00000CF` | Sharing paused |
| `STATUS_REQUEST_NOT_ACCEPTED` | `0xC00000D0` | Request not accepted |
| `STATUS_REDIRECTOR_PAUSED` | `0xC00000D1` | Redirector paused |
| `STATUS_NET_WRITE_FAULT` | `0xC00000D2` | Network write fault |
| `STATUS_PROFILING_AT_LIMIT` | `0xC00000D3` | Profiling limit reached |
| `STATUS_NOT_SAME_DEVICE` | `0xC00000D4` | Not the same device |
| `STATUS_FILE_RENAMED` | `0xC00000D5` | File renamed |
| `STATUS_VIRTUAL_CIRCUIT_CLOSED` | `0xC00000D6` | Virtual circuit closed |
| `STATUS_NO_SECURITY_ON_OBJECT` | `0xC00000D7` | No security on the object |
| `STATUS_CANT_WAIT` | `0xC00000D8` | Cannot wait |
| `STATUS_PIPE_EMPTY` | `0xC00000D9` | Pipe empty |
| `STATUS_CANT_ACCESS_DOMAIN_INFO` | `0xC00000DA` | Cannot access domain information |
| `STATUS_CANT_TERMINATE_SELF` | `0xC00000DB` | Cannot terminate itself |
| `STATUS_INVALID_SERVER_STATE` | `0xC00000DC` | Invalid server state |
| `STATUS_INVALID_DOMAIN_STATE` | `0xC00000DD` | Invalid domain state |
| `STATUS_INVALID_DOMAIN_ROLE` | `0xC00000DE` | Invalid domain role |
| `STATUS_NO_SUCH_DOMAIN` | `0xC00000DF` | No domain |
| `STATUS_DOMAIN_EXISTS` | `0xC00000E0` | Domain already exists |
| `STATUS_DOMAIN_LIMIT_EXCEEDED` | `0xC00000E1` | Domain limit exceeded |
| `STATUS_OPLOCK_NOT_GRANTED` | `0xC00000E2` | Oplock not granted |
| `STATUS_INVALID_OPLOCK_PROTOCOL` | `0xC00000E3` | Invalid oplock protocol |
| `STATUS_INTERNAL_DB_CORRUPTION` | `0xC00000E4` | Internal DB is corrupt |
| `STATUS_INTERNAL_ERROR` | `0xC00000E5` | Internal error |
| `STATUS_GENERIC_NOT_MAPPED` | `0xC00000E6` | Generic not mapped |
| `STATUS_BAD_DESCRIPTOR_FORMAT` | `0xC00000E7` | Invalid descriptor format |
| `STATUS_INVALID_USER_BUFFER` | `0xC00000E8` | Invalid user buffer |
| `STATUS_UNEXPECTED_IO_ERROR` | `0xC00000E9` | Unexpected I/O error |
| `STATUS_UNEXPECTED_MM_CREATE_ERR` | `0xC00000EA` | MM create error |
| `STATUS_UNEXPECTED_MM_MAP_ERROR` | `0xC00000EB` | MM map error |
| `STATUS_UNEXPECTED_MM_EXTEND_ERR` | `0xC00000EC` | MM extend error |
| `STATUS_NOT_LOGON_PROCESS` | `0xC00000ED` | Not a logon process |
| `STATUS_LOGON_SESSION_EXISTS` | `0xC00000EE` | Logon session already exists |
| `STATUS_INVALID_PARAMETER_1` | `0xC00000EF` | Invalid parameter 1 |
| `STATUS_INVALID_PARAMETER_2` | `0xC00000F0` | Invalid parameter 2 |
| `STATUS_INVALID_PARAMETER_3` | `0xC00000F1` | Invalid parameter 3 |
| `STATUS_INVALID_PARAMETER_4` | `0xC00000F2` | Invalid parameter 4 |
| `STATUS_INVALID_PARAMETER_5` | `0xC00000F3` | Invalid parameter 5 |
| `STATUS_INVALID_PARAMETER_6` | `0xC00000F4` | Invalid parameter 6 |
| `STATUS_INVALID_PARAMETER_7` | `0xC00000F5` | Invalid parameter 7 |
| `STATUS_INVALID_PARAMETER_8` | `0xC00000F6` | Invalid parameter 8 |
| `STATUS_INVALID_PARAMETER_9` | `0xC00000F7` | Invalid parameter 9 |
| `STATUS_INVALID_PARAMETER_10` | `0xC00000F8` | Invalid parameter 10 |
| `STATUS_INVALID_PARAMETER_11` | `0xC00000F9` | Invalid parameter 11 |
| `STATUS_INVALID_PARAMETER_12` | `0xC00000FA` | Invalid parameter 12 |
| `STATUS_REDIRECTOR_NOT_STARTED` | `0xC00000FB` | Redirector not started yet |
| `STATUS_REDIRECTOR_STARTED` | `0xC00000FC` | Redirector started |
| `STATUS_STACK_OVERFLOW` | `0xC00000FD` | Stack overflow |
| `STATUS_NO_SUCH_PACKAGE` | `0xC00000FE` | No package |
| `STATUS_BAD_FUNCTION_TABLE` | `0xC00000FF` | Invalid function table |
| `STATUS_VARIABLE_NOT_FOUND` | `0xC0000100` | Variable not found |
| `STATUS_DIRECTORY_NOT_EMPTY` | `0xC0000101` | Directory not empty |
| `STATUS_FILE_CORRUPT_ERROR` | `0xC0000102` | File is corrupt |
| `STATUS_NOT_A_DIRECTORY` | `0xC0000103` | Not a directory |
| `STATUS_BAD_LOGON_SESSION_STATE` | `0xC0000104` | Invalid logon session state |
| `STATUS_LOGON_SESSION_COLLISION` | `0xC0000105` | Logon session conflict |
| `STATUS_NAME_TOO_LONG` | `0xC0000106` | Name too long |
| `STATUS_FILES_OPEN` | `0xC0000107` | Files still open |
| `STATUS_CONNECTION_IN_USE` | `0xC0000108` | Connection in use |
| `STATUS_MESSAGE_NOT_FOUND` | `0xC0000109` | Message not found |
| `STATUS_PROCESS_IS_TERMINATING` | `0xC000010A` | Process is terminating |
| `STATUS_INVALID_LOGON_TYPE` | `0xC000010B` | Invalid logon type |
| `STATUS_NO_GUID_TRANSLATION` | `0xC000010C` | No GUID translation |
| `STATUS_CANNOT_IMPERSONATE` | `0xC000010D` | Cannot impersonate |
| `STATUS_IMAGE_ALREADY_LOADED` | `0xC000010E` | Image already loaded |
| `STATUS_ABIOS_NOT_PRESENT` | `0xC000010F` | No ABIOS |
| `STATUS_ABIOS_LID_NOT_EXIST` | `0xC0000110` | No ABIOS LID |
| `STATUS_ABIOS_LID_ALREADY_OWNED` | `0xC0000111` | ABIOS LID already owned |
| `STATUS_ABIOS_NOT_LID_OWNER` | `0xC0000112` | Not the ABIOS LID owner |
| `STATUS_ABIOS_INVALID_COMMAND` | `0xC0000113` | Invalid ABIOS command |
| `STATUS_ABIOS_INVALID_LID` | `0xC0000114` | Invalid ABIOS LID |
| `STATUS_ABIOS_SELECTOR_NOT_AVAILABLE` | `0xC0000115` | ABIOS selector not available |
| `STATUS_ABIOS_INVALID_SELECTOR` | `0xC0000116` | Invalid ABIOS selector |
| `STATUS_NO_LDT` | `0xC0000117` | No LDT |
| `STATUS_INVALID_LDT_SIZE` | `0xC0000118` | Invalid LDT size |
| `STATUS_INVALID_LDT_OFFSET` | `0xC0000119` | Invalid LDT offset |
| `STATUS_INVALID_LDT_DESCRIPTOR` | `0xC000011A` | Invalid LDT descriptor |
| `STATUS_INVALID_IMAGE_NE_FORMAT` | `0xC000011B` | Invalid NE format |
| `STATUS_RXACT_INVALID_STATE` | `0xC000011C` | Invalid transaction state |
| `STATUS_RXACT_COMMIT_FAILURE` | `0xC000011D` | Transaction commit failed |
| `STATUS_MAPPED_FILE_SIZE_ZERO` | `0xC000011E` | Mapped file size is zero |
| `STATUS_TOO_MANY_OPENED_FILES` | `0xC000011F` | Too many files open |
| `STATUS_CANCELLED` | `0xC0000120` | Cancelled |
| `STATUS_CANNOT_DELETE` | `0xC0000121` | Cannot delete |
| `STATUS_INVALID_COMPUTER_NAME` | `0xC0000122` | Invalid computer name |
| `STATUS_FILE_DELETED` | `0xC0000123` | File deleted |
| `STATUS_SPECIAL_ACCOUNT` | `0xC0000124` | Special account |
| `STATUS_SPECIAL_GROUP` | `0xC0000125` | Special group |
| `STATUS_SPECIAL_USER` | `0xC0000126` | Special user |
| `STATUS_MEMBERS_PRIMARY_GROUP` | `0xC0000127` | Member of the primary group |
| `STATUS_FILE_CLOSED` | `0xC0000128` | File closed |
| `STATUS_TOO_MANY_THREADS` | `0xC0000129` | Too many threads |
| `STATUS_THREAD_NOT_IN_PROCESS` | `0xC000012A` | Thread is not in the process |
| `STATUS_TOKEN_ALREADY_IN_USE` | `0xC000012B` | Token already in use |
| `STATUS_PAGEFILE_QUOTA_EXCEEDED` | `0xC000012C` | Pagefile quota exceeded |
| `STATUS_COMMITMENT_LIMIT` | `0xC000012D` | Commitment limit |
| `STATUS_INVALID_IMAGE_LE_FORMAT` | `0xC000012E` | Invalid LE format |
| `STATUS_INVALID_IMAGE_NOT_MZ` | `0xC000012F` | Not an MZ image |
| `STATUS_INVALID_IMAGE_PROTECT` | `0xC0000130` | Invalid image protection |
| `STATUS_INVALID_IMAGE_WIN_16` | `0xC0000131` | Win16 image |
| `STATUS_LOGON_SERVER_CONFLICT` | `0xC0000132` | Logon server conflict |
| `STATUS_TIME_DIFFERENCE_AT_DC` | `0xC0000133` | Time difference at the DC |
| `STATUS_SYNCHRONIZATION_REQUIRED` | `0xC0000134` | Synchronization required |
| `STATUS_DLL_NOT_FOUND` | `0xC0000135` | DLL not found |
| `STATUS_OPEN_FAILED` | `0xC0000136` | Open failed |
| `STATUS_IO_PRIVILEGE_FAILED` | `0xC0000137` | I/O privilege failed |
| `STATUS_ORDINAL_NOT_FOUND` | `0xC0000138` | Ordinal not found |
| `STATUS_ENTRYPOINT_NOT_FOUND` | `0xC0000139` | Entry point not found |
| `STATUS_CONTROL_C_EXIT` | `0xC000013A` | Exited with Ctrl+C |
| `STATUS_LOCAL_DISCONNECT` | `0xC000013B` | Local disconnect |
| `STATUS_REMOTE_DISCONNECT` | `0xC000013C` | Remote disconnect |
| `STATUS_REMOTE_RESOURCES` | `0xC000013D` | Remote resource |
| `STATUS_LINK_FAILED` | `0xC000013E` | Link failed |
| `STATUS_LINK_TIMEOUT` | `0xC000013F` | Link timeout |
| `STATUS_INVALID_CONNECTION` | `0xC0000140` | Invalid connection |
| `STATUS_INVALID_ADDRESS` | `0xC0000141` | Invalid address |
| `STATUS_DLL_INIT_FAILED` | `0xC0000142` | DLL initialization failed |
| `STATUS_MISSING_SYSTEMFILE` | `0xC0000143` | Missing system file |
| `STATUS_UNHANDLED_EXCEPTION` | `0xC0000144` | Unhandled exception |
| `STATUS_APP_INIT_FAILURE` | `0xC0000145` | Application initialization failure |
| `STATUS_PAGEFILE_CREATE_FAILED` | `0xC0000146` | Pagefile creation failed |
| `STATUS_NO_PAGEFILE` | `0xC0000147` | No pagefile |
| `STATUS_INVALID_LEVEL` | `0xC0000148` | Invalid level |
| `STATUS_WRONG_PASSWORD_CORE` | `0xC0000149` | Password is wrong |
| `STATUS_ILLEGAL_FLOAT_CONTEXT` | `0xC000014A` | Invalid float context |
| `STATUS_PIPE_BROKEN` | `0xC000014B` | Pipe broken |
| `STATUS_REGISTRY_CORRUPT` | `0xC000014C` | Registry is corrupt |
| `STATUS_REGISTRY_IO_FAILED` | `0xC000014D` | Registry I/O failed |
| `STATUS_NO_EVENT_PAIR` | `0xC000014E` | No event pair |
| `STATUS_UNRECOGNIZED_VOLUME` | `0xC000014F` | Unrecognized volume |
| `STATUS_SERIAL_NO_DEVICE_INITED` | `0xC0000150` | Serial device not initialized yet |
| `STATUS_NO_SUCH_ALIAS` | `0xC0000151` | No alias |
| `STATUS_MEMBER_NOT_IN_ALIAS` | `0xC0000152` | Not in the alias |
| `STATUS_MEMBER_IN_ALIAS` | `0xC0000153` | Already in the alias |
| `STATUS_ALIAS_EXISTS` | `0xC0000154` | Alias already exists |
| `STATUS_LOGON_NOT_GRANTED` | `0xC0000155` | Logon not granted |
| `STATUS_TOO_MANY_SECRETS` | `0xC0000156` | Too many secrets |
| `STATUS_SECRET_TOO_LONG` | `0xC0000157` | Secret too long |
| `STATUS_INTERNAL_DB_ERROR` | `0xC0000158` | Internal DB error |
| `STATUS_FULLSCREEN_MODE` | `0xC0000159` | Fullscreen mode |
| `STATUS_TOO_MANY_CONTEXT_IDS` | `0xC000015A` | Too many context IDs |
| `STATUS_LOGON_TYPE_NOT_GRANTED` | `0xC000015B` | Logon type not granted |
| `STATUS_NOT_REGISTRY_FILE` | `0xC000015C` | Not a registry file |
| `STATUS_NT_CROSS_ENCRYPTION_REQUIRED` | `0xC000015D` | Cross encryption required |
| `STATUS_DOMAIN_CTRLR_CONFIG_ERROR` | `0xC000015E` | Domain controller config error |
| `STATUS_FT_MISSING_MEMBER` | `0xC000015F` | FT member missing |
| `STATUS_ILL_FORMED_SERVICE_ENTRY` | `0xC0000160` | Ill-formed service entry |
| `STATUS_ILLEGAL_CHARACTER` | `0xC0000161` | Illegal character |
| `STATUS_UNMAPPABLE_CHARACTER` | `0xC0000162` | Unmappable character |
| `STATUS_UNDEFINED_CHARACTER` | `0xC0000163` | Undefined character |
| `STATUS_FLOPPY_VOLUME` | `0xC0000164` | Floppy volume |
| `STATUS_FLOPPY_ID_MARK_NOT_FOUND` | `0xC0000165` | Floppy ID mark not found |
| `STATUS_FLOPPY_WRONG_CYLINDER` | `0xC0000166` | Wrong floppy cylinder |
| `STATUS_FLOPPY_UNKNOWN_ERROR` | `0xC0000167` | Floppy error |
| `STATUS_FLOPPY_BAD_REGISTERS` | `0xC0000168` | Invalid floppy register |
| `STATUS_DISK_RECALIBRATE_FAILED` | `0xC0000169` | Disk recalibrate failed |
| `STATUS_DISK_OPERATION_FAILED` | `0xC000016A` | Disk operation failed |
| `STATUS_DISK_RESET_FAILED` | `0xC000016B` | Disk reset failed |
| `STATUS_SHARED_IRQ_BUSY` | `0xC000016C` | IRQ is busy |
| `STATUS_FT_ORPHANING` | `0xC000016D` | FT orphaning |
| `STATUS_BIOS_FAILED_TO_CONNECT_INTERRUPT` | `0xC000016E` | BIOS failed to connect the interrupt |
| `STATUS_PARTITION_FAILURE` | `0xC000016F` | Partition failure |
| `STATUS_INVALID_BLOCK_LENGTH` | `0xC0000170` | Invalid block size |
| `STATUS_DEVICE_NOT_PARTITIONED` | `0xC0000171` | Device not partitioned yet |
| `STATUS_UNABLE_TO_LOCK_MEDIA` | `0xC0000172` | Unable to lock the media |
| `STATUS_UNABLE_TO_UNLOAD_MEDIA` | `0xC0000173` | Unable to unload the media |
| `STATUS_EOM_OVERFLOW` | `0xC0000174` | EOM overflow |
| `STATUS_NO_MEDIA` | `0xC0000175` | No media |
| `STATUS_NO_SUCH_MEMBER` | `0xC0000176` | No such member |
| `STATUS_INVALID_MEMBER` | `0xC0000177` | Invalid member |
| `STATUS_KEY_DELETED` | `0xC0000178` | Key deleted |
| `STATUS_NO_LOG_SPACE` | `0xC0000179` | No log space |
| `STATUS_TOO_MANY_SIDS` | `0xC000017A` | Too many SIDs |
| `STATUS_LM_CROSS_ENCRYPTION_REQUIRED` | `0xC000017B` | LM cross encryption required |
| `STATUS_KEY_HAS_CHILDREN` | `0xC000017C` | Key has children |
| `STATUS_CHILD_MUST_BE_VOLATILE` | `0xC000017D` | Child must be volatile |
| `STATUS_DEVICE_CONFIGURATION_ERROR` | `0xC000017E` | Device config error |
| `STATUS_DRIVER_INTERNAL_ERROR` | `0xC000017F` | Driver internal error |
| `STATUS_INVALID_DEVICE_STATE` | `0xC0000180` | Invalid device state |
| `STATUS_IO_DEVICE_ERROR` | `0xC0000181` | I/O device error |
| `STATUS_DEVICE_PROTOCOL_ERROR` | `0xC0000182` | Device protocol error |
| `STATUS_BACKUP_CONTROLLER` | `0xC0000183` | Backup controller |
| `STATUS_LOG_FILE_FULL` | `0xC0000184` | Log file full |
| `STATUS_TOO_LATE` | `0xC0000185` | Too late |
| `STATUS_NO_TRUST_LSA_SECRET` | `0xC0000186` | No trust LSA secret |
| `STATUS_NO_TRUST_SAM_ACCOUNT` | `0xC0000187` | No trust SAM account |
| `STATUS_TRUSTED_DOMAIN_FAILURE` | `0xC0000188` | Trusted domain failed |
| `STATUS_TRUSTED_RELATIONSHIP_FAILURE` | `0xC0000189` | Trust relationship failed |
| `STATUS_EVENTLOG_FILE_CORRUPT` | `0xC000018A` | Event log is corrupt |
| `STATUS_EVENTLOG_CANT_START` | `0xC000018B` | Event log cannot start |
| `STATUS_TRUST_FAILURE` | `0xC000018C` | Trust failed |
| `STATUS_MUTANT_LIMIT_EXCEEDED` | `0xC000018D` | Mutant limit exceeded |
| `STATUS_NETLOGON_NOT_STARTED` | `0xC000018E` | Netlogon not started yet |
| `STATUS_ACCOUNT_EXPIRED` | `0xC000018F` | Account expired |
| `STATUS_POSSIBLE_DEADLOCK` | `0xC0000190` | Possible deadlock |
| `STATUS_NETWORK_CREDENTIAL_CONFLICT` | `0xC0000191` | Network credential conflict |
| `STATUS_REMOTE_SESSION_LIMIT` | `0xC0000192` | Remote session limit |
| `STATUS_EVENTLOG_FILE_CHANGED` | `0xC0000193` | Event log changed |
| `STATUS_NOLOGON_INTERDOMAIN_TRUST_ACCOUNT` | `0xC0000194` | Interdomain trust account |
| `STATUS_NOLOGON_WORKSTATION_TRUST_ACCOUNT` | `0xC0000195` | Workstation trust account |
| `STATUS_NOLOGON_SERVER_TRUST_ACCOUNT` | `0xC0000196` | Server trust account |
| `STATUS_DOMAIN_TRUST_INCONSISTENT` | `0xC0000197` | Domain trust is inconsistent |
| `STATUS_FS_DRIVER_REQUIRED` | `0xC0000198` | FS driver required |
| `STATUS_IMAGE_ALREADY_LOADED_AS_DLL` | `0xC0000199` | Already loaded as a DLL |
| `STATUS_NETWORK_OPEN_RESTRICTION` | `0xC000019A` | Network open restriction |
| `STATUS_NO_USER_SESSION_KEY` | `0xC000019B` | No user session key |
| `STATUS_USER_SESSION_DELETED` | `0xC000019C` | User session deleted |
| `STATUS_RESOURCE_LANG_NOT_FOUND` | `0xC000019D` | Resource language not found |
| `STATUS_INSUFF_SERVER_RESOURCES` | `0xC000019E` | Insufficient server resources |
| `STATUS_INVALID_BUFFER_SIZE` | `0xC000019F` | Invalid buffer size |
| `STATUS_INVALID_ADDRESS_COMPONENT` | `0xC00001A0` | Invalid address component |
| `STATUS_INVALID_ADDRESS_WILDCARD` | `0xC00001A1` | Invalid wildcard |
| `STATUS_TOO_MANY_ADDRESSES` | `0xC00001A2` | Too many addresses |
| `STATUS_ADDRESS_ALREADY_EXISTS` | `0xC00001A3` | Address already exists |
| `STATUS_ADDRESS_CLOSED` | `0xC00001A4` | Address already closed |
| `STATUS_CONNECTION_DISCONNECTED` | `0xC00001A5` | Connection disconnected |
| `STATUS_CONNECTION_RESET` | `0xC00001A6` | Connection reset |
| `STATUS_TOO_MANY_NODES` | `0xC00001A7` | Too many nodes |
| `STATUS_TRANSACTION_ABORTED` | `0xC00001A8` | Transaction was cancelled |
| `STATUS_TRANSACTION_TIMED_OUT` | `0xC00001A9` | Transaction timeout |
| `STATUS_TRANSACTION_NO_RELEASE` | `0xC00001AA` | Transaction has no release |
| `STATUS_TRANSACTION_NO_MATCH` | `0xC00001AB` | Transaction mismatch |
| `STATUS_TRANSACTION_RESPONDED` | `0xC00001AC` | Transaction responded |
| `STATUS_TRANSACTION_INVALID_ID` | `0xC00001AD` | Invalid transaction ID |
| `STATUS_TRANSACTION_INVALID_TYPE` | `0xC00001AE` | Invalid transaction type |
| `STATUS_NOT_SERVER_SESSION` | `0xC00001AF` | Not a server session |
| `STATUS_NOT_CLIENT_SESSION` | `0xC00001B0` | Not a client session |
| `STATUS_CANNOT_LOAD_REGISTRY_FILE` | `0xC00001B1` | Cannot load the registry file |
| `STATUS_DEBUG_ATTACH_FAILED` | `0xC00001B2` | Debug attach failed |
| `STATUS_SYSTEM_PROCESS_TERMINATED` | `0xC00001B3` | System process terminated |
| `STATUS_DATA_NOT_ACCEPTED` | `0xC00001B4` | Data not accepted |
| `STATUS_NO_BROWSER_SERVERS_FOUND` | `0xC00001B5` | No browser servers found |
| `STATUS_VDM_HARD_ERROR` | `0xC00001B6` | VDM hard error |
| `STATUS_DRIVER_CANCEL_TIMEOUT` | `0xC00001B7` | Driver cancel timeout |
| `STATUS_REPLY_MESSAGE_MISMATCH` | `0xC00001B8` | Reply message mismatch |
| `STATUS_MAPPED_ALIGNMENT` | `0xC00001B9` | Mapped alignment |
| `STATUS_IMAGE_CHECKSUM_MISMATCH` | `0xC00001BA` | Image checksum mismatch |
| `STATUS_LOST_WRITEBEHIND_DATA` | `0xC00001BB` | Lost write-behind data |
| `STATUS_CLIENT_SERVER_PARAMETERS_INVALID` | `0xC00001BC` | Invalid client/server parameter |
| `STATUS_PASSWORD_MUST_CHANGE` | `0xC00001BD` | Password must change |
| `STATUS_NOT_FOUND` | `0xC0000225` | Not found |
| `STATUS_PORT_NOT_SET` | `0xC0000353` | Port not set yet |
| `STATUS_DEBUGGER_INACTIVE` | `0xC0000354` | Debugger inactive |
| `STATUS_PROCESS_IS_PROTECTED` | `0xC0000712` | Process is protected |

The top 2 bits of an NTSTATUS are the severity: `00` = success, `01` = informational, `10` = warning, `11` = error. Check it with the `NT_SUCCESS(status)` macro (success if it is not less than 0).
