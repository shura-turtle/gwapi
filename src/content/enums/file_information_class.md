---
name: FILE_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryInformationFile/NtSetInformationFile မှာ ဘာမေးလဲ ရွေးတဲ့ enum။
related: [NtQueryInformationFile, NtSetInformationFile, NtQueryDirectoryFile]
last_updated: "2026-12-31"
---

File အရွယ်၊ နာမည်၊ rename/delete disposition စတာ handle ကနေ မေးဖို့ သုံးတယ်။ NtQueryDirectoryFile ကလည်း directory စာရင်းအတွက် ဒီ enum ကိုပဲ သုံးတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `1` | `FileDirectoryInformation` | Directory entry (နာမည်+အရွယ်+အချိန်) |
| `2` | `FileFullDirectoryInformation` | Directory entry + EA အရွယ် |
| `3` | `FileBothDirectoryInformation` | Directory entry + short name |
| `4` | `FileBasicInformation` | အချိန်တွေ + attributes |
| `5` | `FileStandardInformation` | အရွယ်, link အရေအတွက်, directory လား |
| `6` | `FileInternalInformation` | File ID (index number) |
| `7` | `FileEaInformation` | EA အရွယ် |
| `8` | `FileAccessInformation` | Access mask |
| `9` | `FileNameInformation` | File နာမည် (volume-relative path) |
| `10` | `FileRenameInformation` | Rename လုပ် (set) |
| `11` | `FileLinkInformation` | Hard link ဆောက် (set) |
| `12` | `FileNamesInformation` | Directory နာမည်စာရင်းပဲ |
| `13` | `FileDispositionInformation` | ပိတ်ရင် ဖျက် (set) |
| `14` | `FilePositionInformation` | လက်ရှိ file position |
| `15` | `FileFullEaInformation` | EA အပြည့်အစုံ |
| `16` | `FileModeInformation` | File mode flag တွေ |
| `17` | `FileAlignmentInformation` | Alignment လိုအပ်ချက် |
| `18` | `FileAllInformation` | အချက်အလက် အစုံ (basic+standard+name…) |
| `19` | `FileAllocationInformation` | Allocation အရွယ် သတ်မှတ် (set) |
| `20` | `FileEndOfFileInformation` | EOF သတ်မှတ် (truncate/extend) |
| `21` | `FileAlternateNameInformation` | 8.3 short name |
| `22` | `FileStreamInformation` | Alternate data stream စာရင်း |
| `23` | `FilePipeInformation` | Pipe အချက်အလက် |
| `24` | `FilePipeLocalInformation` | Pipe local အချက်အလက် |
| `25` | `FilePipeRemoteInformation` | Pipe remote အချက်အလက် |
| `26` | `FileMailslotQueryInformation` | Mailslot query |
| `27` | `FileMailslotSetInformation` | Mailslot set |
| `28` | `FileCompressionInformation` | Compression အချက်အလက် |
| `29` | `FileObjectIdInformation` | Object ID |
| `30` | `FileCompletionInformation` | Completion port |
| `31` | `FileMoveClusterInformation` | Move cluster |
| `32` | `FileQuotaInformation` | Quota အချက်အလက် |
| `33` | `FileReparsePointInformation` | Reparse point (symlink/junction) |
| `34` | `FileNetworkOpenInformation` | Network open အချက်အလက် |
| `35` | `FileAttributeTagInformation` | Attributes + reparse tag |
| `36` | `FileTrackingInformation` | Tracking အချက်အလက် |
| `37` | `FileIdBothDirectoryInformation` | Directory entry + file ID + short name |
| `38` | `FileIdFullDirectoryInformation` | Directory entry + file ID |
| `39` | `FileValidDataLengthInformation` | Valid data length |
| `40` | `FileShortNameInformation` | Short name သတ်မှတ် |
| `41` | `FileIoCompletionNotificationInformation` | I/O completion notification |
| `42` | `FileIoStatusBlockRangeInformation` | I/O status block range |
| `43` | `FileIoPriorityHintInformation` | I/O priority hint |
| `44` | `FileSfioReserveInformation` | Sfio reserve |
| `45` | `FileSfioVolumeInformation` | Sfio volume |
| `46` | `FileHardLinkInformation` | Hard link စာရင်း |
| `47` | `FileProcessIdsUsingFileInformation` | File သုံးနေတဲ့ PID စာရင်း |
| `48` | `FileNormalizedNameInformation` | Normalized နာမည် |
| `49` | `FileNetworkPhysicalNameInformation` | Network physical နာမည် |
| `50` | `FileIdGlobalTxDirectoryInformation` | Global Tx directory |
| `51` | `FileIsRemoteDeviceInformation` | Remote device လား |
| `52` | `FileUnusedInformation` | မသုံးတော့ |
| `53` | `FileNumaNodeInformation` | NUMA node |
| `54` | `FileStandardLinkInformation` | Standard link |
| `55` | `FileRemoteProtocolInformation` | Remote protocol |
| `56` | `FileRenameInformationBypassAccessCheck` | Rename (access check ကျော်, kernel) |
| `57` | `FileLinkInformationBypassAccessCheck` | Link (access check ကျော်, kernel) |
| `58` | `FileVolumeNameInformation` | Volume နာမည် |
| `59` | `FileIdInformation` | File ID + volume serial |
| `60` | `FileIdExtdDirectoryInformation` | Directory entry + extended ID |
| `61` | `FileReplaceCompletionInformation` | Completion port လဲ |
| `62` | `FileHardLinkFullIdInformation` | Hard link full ID စာရင်း |
| `63` | `FileIdExtdBothDirectoryInformation` | Directory entry + extended ID + short name |
| `64` | `FileDispositionInformationEx` | Delete disposition (Ex flag တွေ) |
| `65` | `FileRenameInformationEx` | Rename (Ex) |
| `66` | `FileRenameInformationExBypassAccessCheck` | Rename Ex (kernel) |
| `67` | `FileDesiredStorageClassInformation` | Storage class |
| `68` | `FileStatInformation` | Stat အချက်အလက် |
| `69` | `FileMemoryPartitionInformation` | Memory partition |
| `70` | `FileStatLxInformation` | Stat Lx (WSL) |
| `71` | `FileCaseSensitiveInformation` | Case-sensitive directory လား |
| `72` | `FileLinkInformationEx` | Link (Ex) |
| `73` | `FileLinkInformationExBypassAccessCheck` | Link Ex (kernel) |
| `74` | `FileStorageReserveIdInformation` | Storage reserve ID |
| `75` | `FileCaseSensitiveInformationForceAccessCheck` | Case sensitivity (force check) |
| `76` | `FileKnownFolderInformation` | Known folder |
| `77` | `MaxFileInformationClass` | အဆုံးမှတ် |

## Pitfalls (သတိထားစရာ)

- FileDispositionInformation နဲ့ delete-on-close သတ်မှတ်တာက file ကို ဖျက်တဲ့ NT နည်း — Win32 DeleteFile က အတွင်းမှာ ဒါကို သုံးတယ်။
- Directory စာရင်းမှာ entry တစ်ခုချင်းစီက NextEntryOffset နဲ့ ဆက်ထားတယ်။
