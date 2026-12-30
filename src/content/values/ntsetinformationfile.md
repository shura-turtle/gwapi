---
title: "NtSetInformationFile တန်ဖိုးများ"
api: "NtSetInformationFile"
slug_ref: "ntsetinformationfile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## FileInformationClass — အကုန် (set ရတာကို မှတ်ချက်မှာ ရေးထားတယ်)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FileDirectoryInformation` | `1` | folder ထဲက ဖိုင်စာရင်း (အခြေခံ) |
| `FileFullDirectoryInformation` | `2` | ဖိုင်စာရင်း + EA အရွယ် |
| `FileBothDirectoryInformation` | `3` | ဖိုင်စာရင်း + နာမည်အတို (8.3) |
| `FileBasicInformation` | `4` | အချိန်တွေ + attribute (query/set နှစ်ခုလုံး) |
| `FileStandardInformation` | `5` | အရွယ်၊ link အရေအတွက်၊ folder လား |
| `FileInternalInformation` | `6` | File ID (index number) |
| `FileEaInformation` | `7` | EA အရွယ် |
| `FileAccessInformation` | `8` | ဖွင့်တုန်းက ရထားတဲ့ access |
| `FileNameInformation` | `9` | ဖိုင်လမ်းကြောင်း နာမည် |
| `FileRenameInformation` | `10` | နာမည်ပြောင်း/ရွှေ့ (set) |
| `FileLinkInformation` | `11` | Hard link အသစ် လုပ် (set) |
| `FileNamesInformation` | `12` | နာမည်တွေချည်းပဲ စာရင်း |
| `FileDispositionInformation` | `13` | ပိတ်ရင် ဖျက် flag (set) |
| `FilePositionInformation` | `14` | လက်ရှိ file pointer နေရာ (query/set) |
| `FileFullEaInformation` | `15` | EA အပြည့်အစုံ |
| `FileModeInformation` | `16` | ဖွင့်ထားတဲ့ mode flag တွေ |
| `FileAlignmentInformation` | `17` | Alignment လိုအပ်ချက် |
| `FileAllInformation` | `18` | အပေါ်က အများကြီး တစ်ခါတည်း စုပြီး |
| `FileAllocationInformation` | `19` | Disk ပေါ် ခွဲထားတဲ့ အရွယ် (set) |
| `FileEndOfFileInformation` | `20` | ဖိုင်အရွယ် သတ်မှတ်/ဖြတ် (set) |
| `FileAlternateNameInformation` | `21` | နာမည်အတို (8.3) |
| `FileStreamInformation` | `22` | Alternate data stream စာရင်း |
| `FilePipeInformation` | `23` | Pipe mode |
| `FilePipeLocalInformation` | `24` | Pipe local အချက်အလက် |
| `FilePipeRemoteInformation` | `25` | Pipe remote အချက်အလက် |
| `FileMailslotQueryInformation` | `26` | Mailslot မေး |
| `FileMailslotSetInformation` | `27` | Mailslot သတ်မှတ် (set) |
| `FileCompressionInformation` | `28` | Compression အခြေအနေ |
| `FileObjectIdInformation` | `29` | Object ID (GUID) |
| `FileCompletionInformation` | `30` | I/O completion port ဆက်ထား |
| `FileMoveClusterInformation` | `31` | Cluster ရွှေ့ |
| `FileQuotaInformation` | `32` | Quota |
| `FileReparsePointInformation` | `33` | Reparse point tag |
| `FileNetworkOpenInformation` | `34` | Network ဖွင့်ထားတဲ့ အချက်အလက် စု |
| `FileAttributeTagInformation` | `35` | Attribute + reparse tag |
| `FileTrackingInformation` | `36` | Link tracking |
| `FileIdBothDirectoryInformation` | `37` | ဖိုင်စာရင်း + file ID + နာမည်အတို |
| `FileIdFullDirectoryInformation` | `38` | ဖိုင်စာရင်း + file ID |
| `FileValidDataLengthInformation` | `39` | Valid data အရှည် (set) |
| `FileShortNameInformation` | `40` | နာမည်အတို သတ်မှတ် (set) |
| `FileIoCompletionNotificationInformation` | `41` | Completion အသိပေးပုံ (set) |
| `FileIoStatusBlockRangeInformation` | `42` | Status block range (set) |
| `FileIoPriorityHintInformation` | `43` | I/O priority hint (query/set) |
| `FileSfioReserveInformation` | `44` | Sfio reserve |
| `FileSfioVolumeInformation` | `45` | Sfio volume |
| `FileHardLinkInformation` | `46` | Hard link စာရင်း |
| `FileProcessIdsUsingFileInformation` | `47` | ဒီဖိုင်ကို သုံးနေတဲ့ process တွေ |
| `FileNormalizedNameInformation` | `48` | ပုံမှန်ပုံစံ လမ်းကြောင်း |
| `FileNetworkPhysicalNameInformation` | `49` | Network physical နာမည် |
| `FileIdGlobalTxDirectoryInformation` | `50` | Global Tx directory |
| `FileIsRemoteDeviceInformation` | `51` | Remote device လား |
| `FileUnusedInformation` | `52` | မသုံးတော့ဘူး |
| `FileNumaNodeInformation` | `53` | NUMA node |
| `FileStandardLinkInformation` | `54` | Link အချက်အလက် |
| `FileRemoteProtocolInformation` | `55` | Remote protocol |
| `FileRenameInformationBypassAccessCheck` | `56` | နာမည်ပြောင်း (access check ကျော်၊ Win10+) |
| `FileLinkInformationBypassAccessCheck` | `57` | Hard link (access check ကျော်) |
| `FileVolumeNameInformation` | `58` | Volume နာမည် |
| `FileIdInformation` | `59` | Volume serial + file ID (128-bit) |
| `FileIdExtdDirectoryInformation` | `60` | ဖိုင်စာရင်း + ID အပြည့် |
| `FileReplaceCompletionInformation` | `61` | Completion port အစားထိုး (set) |
| `FileHardLinkFullIdInformation` | `62` | Hard link ID အပြည့် |
| `FileIdExtdBothDirectoryInformation` | `63` | ဖိုင်စာရင်း + ID အပြည့် + နာမည်အတို |
| `FileDispositionInformationEx` | `64` | ဖျက်ပုံ အသေးစိတ် (set, Win10+) |
| `FileRenameInformationEx` | `65` | နာမည်ပြောင်း အသေးစိတ် (set) |
| `FileRenameInformationExBypassAccessCheck` | `66` | နာမည်ပြောင်း Ex (access check ကျော်) |
| `FileDesiredStorageClassInformation` | `67` | Storage class (set) |
| `FileStatInformation` | `68` | ID/အချိန်/အရွယ်/attribute စုပြီး (Win10 1709+) |
| `FileMemoryPartitionInformation` | `69` | Memory partition (set) |
| `FileStatLxInformation` | `70` | WSL အတွက် stat (Win10 1803+) |
| `FileCaseSensitiveInformation` | `71` | Folder case-sensitive လား (query/set) |
| `FileLinkInformationEx` | `72` | Hard link Ex (set) |
| `FileLinkInformationExBypassAccessCheck` | `73` | Hard link Ex (access check ကျော်) |
| `FileStorageReserveIdInformation` | `74` | Storage reserve ID |
| `FileCaseSensitiveInformationForceAccessCheck` | `75` | Case-sensitive (access check အတင်း) |
| `FileKnownFolderInformation` | `76` | Known folder |
| `FileStatBasicInformation` | `77` | Stat အခြေခံ (Win11 အသစ်) |
